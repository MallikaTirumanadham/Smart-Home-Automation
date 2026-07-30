import React from 'react';
import { Cpu, Check, Zap, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DeviceCatalog = () => {
  const catalogDevices = [
    { name: 'Aura Glow Smart Chandelier', type: 'Light', watts: '60W', price: '$89', room: 'Living Room', icon: '💡' },
    { name: 'Polaris Inverter AC 1.5T', type: 'Climate AC', watts: '1400W', price: '$599', room: 'Bedroom', icon: '❄️' },
    { name: 'Sentinel Deadbolt Lock V2', type: 'Door Lock', watts: '15W', price: '$149', room: 'Outdoor', icon: '🔒' },
    { name: 'Breeze Ceiling Fan Pro', type: 'Smart Fan', watts: '75W', price: '$119', room: 'Kitchen', icon: '🌀' },
    { name: 'Vision HD Night Cam 1080P', type: 'Camera', watts: '25W', price: '$199', room: 'Garage', icon: '📹' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <div>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>IoT Device Catalog & Subscriptions</h1>
        <p style={{ color: 'var(--text-muted)' }}>Explore compatible smart home devices, firmware specifications, and subscription plans.</p>
      </div>

      {/* Catalog Grid */}
      <div className="grid-3">
        {catalogDevices.map((dev, i) => (
          <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ fontSize: '2.2rem' }}>{dev.icon}</div>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: '#fff' }}>{dev.name}</h3>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{dev.type} • {dev.room}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>{dev.price}</span>
              <span className="badge badge-info">{dev.watts}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Subscription Pricing Table */}
      <div style={{ marginTop: '20px' }}>
        <h2 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '20px', textAlign: 'center' }}>Subscription Membership Plans</h2>
        <div className="grid-3">
          {/* Basic */}
          <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="badge badge-info">Basic Tier</span>
            <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>Free</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Up to 5 devices, manual controls, basic dashboard.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#e5e7eb' }}>
              <div>✓ 5 IoT Device limit</div>
              <div>✓ Standard dashboards</div>
              <div>✓ 1 Active Guest pass</div>
            </div>
          </div>

          {/* Pro */}
          <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px', border: '2px solid var(--primary)', position: 'relative' }}>
            <span className="badge badge-success" style={{ position: 'absolute', top: '-12px', right: '20px' }}>MOST POPULAR</span>
            <span className="badge badge-info">Pro Resident</span>
            <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>$19 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span></h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Unlimited devices, automated routine scheduler, energy analytics.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#e5e7eb' }}>
              <div>✓ Unlimited IoT devices</div>
              <div>✓ Automated routines engine</div>
              <div>✓ Recharts energy analytics</div>
              <div>✓ Unlimited QR guest passes</div>
            </div>
            <Link to="/register" className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }}>Upgrade to Pro</Link>
          </div>

          {/* Enterprise */}
          <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="badge badge-warning">Enterprise Hub</span>
            <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>$49 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span></h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Multi-property hubs, priority firmware deployments, 24/7 audit logs.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#e5e7eb' }}>
              <div>✓ Everything in Pro</div>
              <div>✓ Admin Audit Log access</div>
              <div>✓ Firmware OTA push</div>
              <div>✓ Dedicated partner API</div>
            </div>
            <Link to="/register" className="btn btn-secondary" style={{ width: '100%', marginTop: 'auto' }}>Contact Sales</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
