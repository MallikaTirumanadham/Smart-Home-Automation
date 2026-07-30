import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import api from '../../services/api';
import { QrCode, CheckCircle, AlertTriangle } from 'lucide-react';

export const ValidateQRModal = ({ isOpen, onClose, onValidated }) => {
  const [accessCode, setAccessCode] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleValidate = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await api.post('/guests/validate', { accessCode });
      if (res.data.success) {
        setResult(res.data.guestKey);
        if (onValidated) onValidated(res.data.guestKey);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to validate access code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Validate Guest Access Pass Code">
      <form onSubmit={handleValidate}>
        <div className="form-group">
          <label>Enter Pass Access Code or Scan QR Token</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. PASS-GUEST-DEMO-2026"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
          <QrCode size={18} /> {loading ? 'Validating Token...' : 'Validate Access Key'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: '8px', color: '#f43f5e', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: '600', marginBottom: '8px' }}>
            <CheckCircle size={18} /> Access Pass Valid & Active!
          </div>
          <p><strong>Guest:</strong> {result.guestName} ({result.guestEmail})</p>
          <p><strong>Host:</strong> {result.hostResident?.name || 'Resident Host'}</p>
          <p><strong>Permitted Devices:</strong> {result.permittedDevices?.length || 0} Devices Authorized</p>
          <p><strong>Expires:</strong> {new Date(result.validUntil).toLocaleString()}</p>
        </div>
      )}
    </Modal>
  );
};
