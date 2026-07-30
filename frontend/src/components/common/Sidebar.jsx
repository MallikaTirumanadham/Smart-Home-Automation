import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Cpu,
  Sliders,
  Zap,
  QrCode,
  CreditCard,
  ShieldCheck,
  Globe,
  FileText,
  UserCheck,
  Settings,
  Activity
} from 'lucide-react';

export const Sidebar = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-card)',
      backdropFilter: 'blur(16px)',
      borderRight: '1px solid var(--glass-border)',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      minHeight: 'calc(100vh - 65px)'
    }}>
      {/* Resident Navigation */}
      {user.role === 'Resident' && (
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em', fontWeight: '700', paddingLeft: '10px' }}>
            Resident Portal
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
            <NavLink to="/resident" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={18} /> Dashboard (Live)
            </NavLink>
            <NavLink to="/resident/devices" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Cpu size={18} /> Devices & Routines
            </NavLink>
            <NavLink to="/resident/energy" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Zap size={18} /> Energy Analytics
            </NavLink>
            <NavLink to="/resident/guest-invite" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <QrCode size={18} /> QR Guest Passes
            </NavLink>
            <NavLink to="/resident/subscriptions" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <CreditCard size={18} /> Subscriptions & Billing
            </NavLink>
          </div>
        </div>
      )}

      {/* Guest Navigation */}
      {user.role === 'Guest' && (
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em', fontWeight: '700', paddingLeft: '10px' }}>
            Guest Portal
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
            <NavLink to="/guest" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={18} /> Allowed Devices
            </NavLink>
            <NavLink to="/guest/my-key" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <QrCode size={18} /> My Access Key
            </NavLink>
            <NavLink to="/guest/logs" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <FileText size={18} /> Usage Logs
            </NavLink>
            <NavLink to="/guest/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <UserCheck size={18} /> Access Expiration Profile
            </NavLink>
          </div>
        </div>
      )}

      {/* Admin Navigation */}
      {user.role === 'Admin' && (
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em', fontWeight: '700', paddingLeft: '10px' }}>
            Admin Console
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
            <NavLink to="/admin" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Activity size={18} /> System Diagnostics
            </NavLink>
            <NavLink to="/admin/registries" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Globe size={18} /> Global Device Registries
            </NavLink>
            <NavLink to="/admin/audits" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <ShieldCheck size={18} /> Finance & Audit Logs
            </NavLink>
          </div>
        </div>
      )}

      {/* General Public Catalog */}
      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em', fontWeight: '700', paddingLeft: '10px' }}>
          Explore
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
          <NavLink to="/catalog" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Cpu size={18} /> Public Device Catalog
          </NavLink>
        </div>
      </div>

      <style>{`
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        .sidebar-link:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
        }
        .sidebar-link.active {
          background: rgba(59, 130, 246, 0.15);
          color: var(--primary);
          border-left: 3px solid var(--primary);
          font-weight: 600;
        }
      `}</style>
    </aside>
  );
};
