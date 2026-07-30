import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, QrCode, Cpu, ArrowRight, Activity, CheckCircle2 } from 'lucide-react';

export const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', paddingBottom: '60px' }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '60px 20px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <span className="badge badge-info" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
          ✨ Full-Stack MERN IoT Control Engine
        </span>

        <h1 style={{ fontSize: '3.2rem', fontWeight: '800', lineHeight: '1.15', maxWidth: '850px' }}>
          Next-Generation <span style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Smart Home Automation</span> Platform
        </h1>

        <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '680px', lineHeight: '1.6' }}>
          Complete IoT control dashboard with real-time Socket.io status feeds, role-based access control (Admin, Resident, Guest), automated routine scheduler, energy analytics, and QR guest pass management.
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
            Get Started Now <ArrowRight size={18} />
          </Link>
          <Link to="/catalog" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
            Explore Device Catalog
          </Link>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="grid-3">
        <div className="glass-card" style={{ padding: '28px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', marginBottom: '16px' }}>
            <Cpu size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '10px' }}>Real-time IoT Telemetry</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.5' }}>
            Instant device state synchronization powered by WebSockets. Control lights, AC, fan speeds, locks, and live HD security camera feeds.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6', marginBottom: '16px' }}>
            <QrCode size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '10px' }}>QR Guest Passes</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.5' }}>
            Residents can issue temporary QR access keys with custom device permissions and automatic expiration countdown timers.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', marginBottom: '16px' }}>
            <Zap size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '10px' }}>Energy Analytics Engine</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.5' }}>
            Track power usage, kWh consumption, estimated daily utility costs, and room-by-room charts rendered via interactive Recharts.
          </p>
        </div>
      </section>

      {/* Security & Access Levels Card */}
      <section className="glass-card" style={{ padding: '36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <span className="badge badge-warning" style={{ marginBottom: '10px' }}>Strict RBAC Security</span>
          <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '10px' }}>Three Isolated User Roles</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)', marginTop: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} color="#10b981" /> <strong>Admin:</strong> System diagnostics, global device registry, firmware deployments, audit logs.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} color="#10b981" /> <strong>Resident:</strong> Full device control, automation rule builder, QR guest pass issuer.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} color="#10b981" /> <strong>Guest:</strong> Controlled access to specifically permitted devices & expiration countdown.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
