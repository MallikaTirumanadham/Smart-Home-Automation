import React, { useState, useEffect, useContext } from 'react';
import api from '../../services/api';
import { SocketContext } from '../../context/SocketContext';
import { DeviceCard } from '../../components/devices/DeviceCard';
import { AddDeviceModal } from '../../components/devices/AddDeviceModal';
import { EnergyGauges } from '../../components/analytics/EnergyGauges';
import { Plus, Search, Filter, Cpu, Zap, Activity, RefreshCw } from 'lucide-react';

export const ResidentDashboard = () => {
  const { socket } = useContext(SocketContext);

  const [devices, setDevices] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [liveLogs, setLiveLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Search & Filters state
  const [search, setSearch] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const fetchDashboardData = async () => {
    try {
      const [devRes, energyRes] = await Promise.all([
        api.get('/devices'),
        api.get('/energy/analytics')
      ]);

      if (devRes.data.success) setDevices(devRes.data.devices);
      if (energyRes.data.success) setAnalytics(energyRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Listen to Socket.io Real-time Device Updates
  useEffect(() => {
    if (!socket) return;

    socket.on('device:updated', (updatedDev) => {
      setDevices((prev) => prev.map((d) => (d._id === updatedDev._id ? updatedDev : d)));
      setLiveLogs((prev) => [
        { time: new Date().toLocaleTimeString(), text: `Device '${updatedDev.name}' state toggled to ${updatedDev.status.state}` },
        ...prev.slice(0, 9)
      ]);
    });

    socket.on('device:added', (newDev) => {
      setDevices((prev) => [newDev, ...prev]);
    });

    socket.on('device:deleted', ({ id }) => {
      setDevices((prev) => prev.filter((d) => d._id !== id));
    });

    socket.on('energy:telemetry', (data) => {
      setLiveLogs((prev) => [
        { time: new Date().toLocaleTimeString(), text: `Energy Telemetry: ${data.deviceName} drew ${data.kwh} kWh ($${data.cost})` },
        ...prev.slice(0, 9)
      ]);
    });

    return () => {
      socket.off('device:updated');
      socket.off('device:added');
      socket.off('device:deleted');
      socket.off('energy:telemetry');
    };
  }, [socket]);

  const handleToggleDevice = async (id, updatePayload) => {
    try {
      const res = await api.put(`/devices/${id}`, updatePayload);
      if (res.data.success) {
        setDevices((prev) => prev.map((d) => (d._id === id ? res.data.device : d)));
      }
    } catch (err) {
      console.error('Toggle failed', err);
    }
  };

  const handleAddDevice = async (newDevData) => {
    try {
      const res = await api.post('/devices', newDevData);
      if (res.data.success) {
        setDevices((prev) => [res.data.device, ...prev]);
      }
    } catch (err) {
      console.error('Add device failed', err);
    }
  };

  const handleDeleteDevice = async (id) => {
    try {
      const res = await api.delete(`/devices/${id}`);
      if (res.data.success) {
        setDevices((prev) => prev.filter((d) => d._id !== id));
      }
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  // Filtered devices
  const filteredDevices = devices.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchRoom = selectedRoom === 'All' || d.room === selectedRoom;
    const matchType = selectedType === 'All' || d.type === selectedType;
    const matchStatus = selectedStatus === 'All' || d.connectionStatus === selectedStatus;
    return matchSearch && matchRoom && matchType && matchStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Top Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Resident Smart Control Hub</h1>
          <p style={{ color: 'var(--text-muted)' }}>Real-time IoT device widgets, live energy gauges & status feeds.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={fetchDashboardData} className="btn btn-secondary btn-sm">
            <RefreshCw size={16} /> Refresh
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Register Device
          </button>
        </div>
      </div>

      {/* Energy Analytics Summary Gauges */}
      {analytics && (
        <EnergyGauges
          summary={analytics.summary}
          timeSeries={analytics.timeSeries}
          roomBreakdown={analytics.roomBreakdown}
        />
      )}

      {/* Search & Filtering Controls */}
      <div className="glass-card" style={{ padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 260px' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="form-input"
            placeholder="Search device name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '8px 12px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <select className="form-select" value={selectedRoom} onChange={(e) => setSelectedRoom(e.target.value)} style={{ width: 'auto' }}>
            <option value="All">All Rooms</option>
            <option value="Living Room">Living Room</option>
            <option value="Bedroom">Bedroom</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Garage">Garage</option>
            <option value="Outdoor">Outdoor</option>
          </select>

          <select className="form-select" value={selectedType} onChange={(e) => setSelectedType(e.target.value)} style={{ width: 'auto' }}>
            <option value="All">All Types</option>
            <option value="light">Lights</option>
            <option value="fan">Fans</option>
            <option value="door">Door Locks</option>
            <option value="ac">Climate AC</option>
            <option value="camera">Security Cam</option>
          </select>

          <select className="form-select" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} style={{ width: 'auto' }}>
            <option value="All">Connection: All</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
      </div>

      {/* Live Device Widgets Grid & Live WebSocket Feed Sidebar */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px' }}>
        {/* Devices Grid */}
        <div>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '16px' }}>
            Smart Devices ({filteredDevices.length})
          </h3>

          {loading ? (
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading smart devices...
            </div>
          ) : filteredDevices.length === 0 ? (
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No devices match the active search/filter criteria.
            </div>
          ) : (
            <div className="grid-3">
              {filteredDevices.map((device) => (
                <DeviceCard
                  key={device._id}
                  device={device}
                  onToggle={handleToggleDevice}
                  onUpdate={handleToggleDevice}
                  onDelete={handleDeleteDevice}
                />
              ))}
            </div>
          )}
        </div>

        {/* Live WebSocket Event Activity Feed */}
        <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="var(--primary)" />
            <h4 style={{ fontSize: '1rem', color: '#fff', margin: 0 }}>Live Telemetry Feed</h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', maxHeight: '420px', overflowY: 'auto' }}>
            {liveLogs.length === 0 ? (
              <span style={{ color: 'var(--text-muted)' }}>Listening for real-time WebSocket ticks...</span>
            ) : (
              liveLogs.map((log, i) => (
                <div key={i} style={{ padding: '8px 10px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px', borderLeft: '2px solid var(--primary)' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>{log.time}</span>
                  <span style={{ color: '#e5e7eb' }}>{log.text}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <AddDeviceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddDevice}
      />
    </div>
  );
};
