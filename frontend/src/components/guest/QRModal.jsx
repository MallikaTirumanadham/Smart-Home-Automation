import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Modal } from '../common/Modal';
import { Copy, Check, Clock } from 'lucide-react';

export const QRModal = ({ isOpen, onClose, pass }) => {
  const [copied, setCopied] = React.useState(false);

  if (!pass) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(pass.accessCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Temporary Guest QR Access Pass">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
        {/* QR Code Canvas */}
        <div style={{
          background: '#fff',
          padding: '16px',
          borderRadius: '16px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.5)'
        }}>
          <QRCodeSVG
            value={pass.qrCodeDataUrl || pass.accessCode}
            size={200}
            bgColor="#ffffff"
            fgColor="#0a0d14"
            level="H"
          />
        </div>

        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>ACCESS CODE TOKEN</span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '4px' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', letterSpacing: '0.05em' }}>{pass.accessCode}</h3>
            <button onClick={handleCopy} className="btn btn-secondary btn-sm" style={{ padding: '6px' }}>
              {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 18px', borderRadius: 'var(--radius-sm)', width: '100%', fontSize: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
            <span>Issued For:</span>
            <strong style={{ color: '#fff' }}>{pass.guestName} ({pass.guestEmail})</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', marginTop: '6px' }}>
            <span>Valid Until:</span>
            <strong style={{ color: 'var(--accent-amber)' }}>{new Date(pass.validUntil).toLocaleString()}</strong>
          </div>
        </div>

        <button onClick={onClose} className="btn btn-primary" style={{ width: '100%' }}>Done</button>
      </div>
    </Modal>
  );
};
