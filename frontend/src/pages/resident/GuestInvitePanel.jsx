import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { QRModal } from '../../components/guest/QRModal';
import { ValidateQRModal } from '../../components/guest/ValidateQRModal';
import { QrCode, Plus, ShieldAlert, CheckCircle, Clock, Trash2, Key } from 'lucide-react';

export const GuestInvitePanel = () => {
  const [passes, setPasses] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form inputs
  const [guestEmail, setGuestEmail] = useState('');
  const [guestName, setGuestName] = useState('');
  const [durationHours, setDurationHours] = useState(24);
  const [selectedDeviceIds, setSelectedDeviceIds] = useState([]);

  // Modal view states
  const [selectedPassForModal, setSelectedPassForModal] = useState(null);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isValidateModalOpen, setIsValidateModalOpen] = useState(false);

  const fetchPassesAndDevices = async () => {
    try {
      const [pRes, dRes] = await Promise.all([
        api.get('/guests/passes'),
        api.get('/devices')
      ]);
      if (pRes.data.success) setPasses(pRes.data.passes);
      if (dRes.data.success) setDevices(dRes.data.devices);
    } catch (err) {
      console.error('Failed to load guest passes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPassesAndDevices();
  }, []);

  const handleDeviceCheck = (id) => {
    if (selectedDeviceIds.includes(id)) {
      setSelectedDeviceIds(selectedDeviceIds.filter((dId) => dId !== id));
    } else {
      setSelectedDeviceIds([...selectedDeviceIds, id]);
    }
  };

  const handleGeneratePass = async (e) => {
    e.preventDefault();
    if (!guestEmail.trim()) return;

    try {
      const res = await api.post('/guests/generate', {
        guestEmail,
        guestName: guestName || 'Guest User',
        durationHours: parseInt(durationHours),
        permittedDevices: selectedDeviceIds
      });

      if (res.data.success) {
        setSelectedPassForModal(res.data.guestKey);
        setIsQRModalOpen(true);
        setGuestEmail('');
        setGuestName('');
        setSelectedDeviceIds([]);
        fetchPassesAndDevices();
      }
    } catch (err) {
      console.error('Generate pass error', err);
    }
  };

  const handleRevokePass = async (id) => {
    try {
      const res = await api.put(`/guests/passes/${id}/revoke`);
      if (res.data.success) {
        fetchPassesAndDevices();
      }
    } catch (err) {
      console.error('Revoke pass error', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>QR Guest Pass Access Registry</h1>
          <p style={{ color: 'var(--text-muted)' }}>Generate secure temporary invitation QR codes with device-level permission controls.</p>
        </div>

        <button onClick={() => setIsValidateModalOpen(true)} className="btn btn-secondary">
          <Key size={18} /> Test & Validate QR Key Token
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        {/* Pass Generation Form */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <QrCode size={20} color="var(--primary)" /> Issue New QR Pass
          </h3>

          <form onSubmit={handleGeneratePass} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label>Guest Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="guest@smarthome.io"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Guest Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Jordan Smith"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Validity Duration</label>
              <select className="form-select" value={durationHours} onChange={(e) => setDurationHours(e.target.value)}>
                <option value={2}>2 Hours (Short Visit)</option>
                <option value={12}>12 Hours (Half Day)</option>
                <option value={24}>24 Hours (Full Day)</option>
                <option value={72}>72 Hours (Weekend Stay)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Permitted Devices for Guest:</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto', padding: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                {devices.map((dev) => (
                  <label key={dev._id} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#e5e7eb', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedDeviceIds.includes(dev._id)}
                      onChange={() => handleDeviceCheck(dev._id)}
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <span>{dev.name} ({dev.room})</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '6px' }}>
              <QrCode size={18} /> Generate QR Pass Code
            </button>
          </form>
        </div>

        {/* Active Issued Passes Table */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Issued Guest Access Keys ({passes.length})</h3>

          {loading ? (
            <div style={{ color: 'var(--text-muted)' }}>Loading passes...</div>
          ) : passes.length === 0 ? (
            <div style={{ color: 'var(--text-muted)' }}>No guest passes generated yet.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', color: '#e5e7eb' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    <th style={{ padding: '10px' }}>Pass Code</th>
                    <th style={{ padding: '10px' }}>Guest</th>
                    <th style={{ padding: '10px' }}>Devices</th>
                    <th style={{ padding: '10px' }}>Expires</th>
                    <th style={{ padding: '10px' }}>Status</th>
                    <th style={{ padding: '10px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {passes.map((pass) => (
                    <tr key={pass._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '10px' }}>
                        <button
                          onClick={() => { setSelectedPassForModal(pass); setIsQRModalOpen(true); }}
                          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '700', cursor: 'pointer', fontFamily: 'monospace' }}
                        >
                          {pass.accessCode}
                        </button>
                      </td>
                      <td style={{ padding: '10px' }}>{pass.guestName}<br/><span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pass.guestEmail}</span></td>
                      <td style={{ padding: '10px' }}>{pass.permittedDevices?.length || 0} Allowed</td>
                      <td style={{ padding: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(pass.validUntil).toLocaleString()}</td>
                      <td style={{ padding: '10px' }}>
                        <span className={`badge ${pass.status === 'active' ? 'badge-success' : pass.status === 'expired' ? 'badge-warning' : 'badge-danger'}`} style={{ fontSize: '0.65rem' }}>
                          {pass.status}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>
                        {pass.status === 'active' && (
                          <button onClick={() => handleRevokePass(pass._id)} className="btn btn-danger btn-sm" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <QRModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        pass={selectedPassForModal}
      />

      <ValidateQRModal
        isOpen={isValidateModalOpen}
        onClose={() => setIsValidateModalOpen(false)}
      />
    </div>
  );
};
