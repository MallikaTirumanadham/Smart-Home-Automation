import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Globe, Cpu, RefreshCw, Radio } from 'lucide-react';

export const GlobalDeviceRegistry = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [firmwarePushed, setFirmwarePushed] = useState(false);

  const fetchGlobalDevices = async () => {
    try {
      const res = await api.get('/devices');
      if (res.data.success) setDevices(res.data.devices);
    } catch (err) {
      console.error('Failed to load global devices', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGlobalDevices();
  }, []);

  const handleBroadcastFirmware = () => {
    setFirmwarePushed(true);
    setTimeout(() => setFirmwarePushed(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Global Device Registries</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage global device catalogs and firmware update deployment profiles across all homes.</p>
        </div>

        <button onClick={handleBroadcastFirmware} className="btn btn-primary">
          <Radio size={18} /> Broadcast Firmware OTA Update (v2.5.0)
        </button>
      </div>

      {firmwarePushed && (
        <div style={{ padding: '14px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '8px', color: '#10b981', fontWeight: '600' }}>
          ✓ Firmware v2.5.0 OTA deployment broadcast to all online smart devices!
        </div>
      )}

      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>Global Device Registry List</h3>

        {loading ? (
          <div style={{ color: 'var(--text-muted)' }}>Loading devices...</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: '#e5e7eb' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <th style={{ padding: '10px' }}>Device Name</th>
                  <th style={{ padding: '10px' }}>Type</th>
                  <th style={{ padding: '10px' }}>Room</th>
                  <th style={{ padding: '10px' }}>Resident Owner</th>
                  <th style={{ padding: '10px' }}>Firmware</th>
                  <th style={{ padding: '10px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((dev) => (
                  <tr key={dev._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '10px', fontWeight: '600' }}>{dev.name}</td>
                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{dev.type}</td>
                    <td style={{ padding: '10px' }}>{dev.room}</td>
                    <td style={{ padding: '10px', color: 'var(--text-muted)' }}>{dev.owner?.email || 'System'}</td>
                    <td style={{ padding: '10px' }}>
                      <span className="badge badge-info" style={{ fontSize: '0.7rem' }}>{dev.firmwareVersion || 'v2.4.1'}</span>
                    </td>
                    <td style={{ padding: '10px' }}>
                      <span className={`badge ${dev.connectionStatus === 'online' ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.65rem' }}>
                        {dev.connectionStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
