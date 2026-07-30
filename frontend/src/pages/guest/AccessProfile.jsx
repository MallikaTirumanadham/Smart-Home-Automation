import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { UserCheck, ShieldCheck, Mail, Calendar } from 'lucide-react';

export const AccessProfile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ maxWidth: '560px', margin: '20px auto', width: '100%' }}>
      <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <img
            src={user?.profilePicture || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt="Guest Avatar"
            style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid var(--primary)', marginBottom: '12px' }}
          />
          <h2 style={{ fontSize: '1.5rem', color: '#fff', fontWeight: '700' }}>{user?.name || 'Jordan Guest'}</h2>
          <span className="badge badge-warning">Temporary Guest Session</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Email:</span>
            <strong style={{ color: '#fff' }}>{user?.email || 'guest@smarthome.io'}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Resident Host:</span>
            <strong style={{ color: 'var(--primary)' }}>Alex Mercer (Resident)</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Access Valid Until:</span>
            <strong style={{ color: 'var(--accent-amber)' }}>{new Date(Date.now() + 24*60*60*1000).toLocaleString()}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Authorized Devices:</span>
            <strong style={{ color: 'var(--accent-emerald)' }}>2 Smart Devices</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
