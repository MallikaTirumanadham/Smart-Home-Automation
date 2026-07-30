import React from 'react';
import { FileText, Clock, CheckCircle } from 'lucide-react';

export const UsageLogs = () => {
  const guestLogs = [
    { time: '19:42:10', action: 'Unlocked Front Porch Smart Deadbolt', device: 'Front Porch Smart Deadbolt', status: 'Success' },
    { time: '18:15:02', action: 'Toggled Living Room Smart Chandelier ON', device: 'Living Room Smart Chandelier', status: 'Success' },
    { time: '14:30:00', action: 'Validated QR Access Key at Hub Scanner', device: 'System Gateway', status: 'Success' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Guest Usage Logs</h1>
        <p style={{ color: 'var(--text-muted)' }}>Audit history of device operations executed during your guest session.</p>
      </div>

      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {guestLogs.map((log, i) => (
            <div key={i} style={{ padding: '12px 16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={18} color="#10b981" />
                <div>
                  <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: '600' }}>{log.action}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>{log.device}</span>
                </div>
              </div>
              <span className="badge badge-info" style={{ fontSize: '0.75rem' }}>{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
