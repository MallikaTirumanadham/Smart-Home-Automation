import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { DeviceCard } from '../../components/devices/DeviceCard';
import { ShieldCheck, Lock } from 'lucide-react';

export const GuestDashboard = () => {
  const [permittedDevices, setPermittedDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGuestDevices = async () => {
    try {
      const res = await api.get('/devices');
      if (res.data.success) {
        setPermittedDevices(res.data.devices);
      }
    } catch (err) {
      console.error('Failed to load guest devices', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuestDevices();
  }, []);

  const handleToggle = async (id, updatePayload) => {
    try {
      const res = await api.put(`/devices/${id}`, updatePayload);
      if (res.data.success) {
        setPermittedDevices((prev) => prev.map((d) => (d._id === id ? res.data.device : d)));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Unauthorized action for guest');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div>
        <span className="badge badge-warning" style={{ marginBottom: '6px' }}>Guest Access Level</span>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Allowed Devices Controller</h1>
        <p style={{ color: 'var(--text-muted)' }}>You have temporary authorization to control specifically permitted devices.</p>
      </div>

      {loading ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading permitted devices...
        </div>
      ) : permittedDevices.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Lock size={32} color="var(--accent-amber)" style={{ marginBottom: '12px' }} />
          <h3>No Permitted Devices Assigned</h3>
          <p>Please contact your Resident host to issue or update your QR access pass permissions.</p>
        </div>
      ) : (
        <div className="grid-3">
          {permittedDevices.map((device) => (
            <DeviceCard
              key={device._id}
              device={device}
              onToggle={handleToggle}
              onUpdate={handleToggle}
              isGuest={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};
