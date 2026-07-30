import React, { useContext } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { AuthContext } from '../../context/AuthContext';
import { QrCode, Clock, ShieldCheck } from 'lucide-react';

export const MyAccessKey = () => {
  const { user } = useContext(AuthContext);

  const mockAccessCode = 'PASS-GUEST-DEMO-2026';
  const qrPayload = JSON.stringify({
    code: mockAccessCode,
    email: user?.email || 'guest@smarthome.io',
    validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  });

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', width: '100%' }}>
      <div className="glass-card" style={{ padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '8px' }}>● ACTIVE DIGITAL PASS</span>
          <h2 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: '700' }}>My Access Key (QR Lock Pass)</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Scan this digital pass at smart door locks or entry scanners</p>
        </div>

        {/* QR Canvas */}
        <div style={{ background: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
          <QRCodeSVG value={qrPayload} size={220} bgColor="#ffffff" fgColor="#0a0d14" level="H" />
        </div>

        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '14px 20px', borderRadius: 'var(--radius-sm)', width: '100%', fontSize: '0.88rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>PASS ACCESS TOKEN:</span>
          <h3 style={{ fontSize: '1.3rem', color: 'var(--primary)', letterSpacing: '0.05em', margin: '4px 0 10px' }}>{mockAccessCode}</h3>

          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            <span>Expiration Clock:</span>
            <strong style={{ color: 'var(--accent-amber)' }}>23 Hours 54 Mins</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
