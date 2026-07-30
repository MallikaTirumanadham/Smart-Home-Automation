import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { SocketContext } from '../../context/SocketContext';
import { Activity, LogOut, User, Wifi, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isConnected } = useContext(SocketContext);

  return (
    <header style={{
      background: 'var(--bg-card)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--glass-border)',
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
        }}>
          <Zap size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: '700', margin: 0 }}>
            Smart<span style={{ color: 'var(--primary)' }}>IoT</span> Control
          </h2>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>MERN Home Automation Hub</span>
        </div>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Connection Status Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <Wifi size={16} color={isConnected ? '#10b981' : '#f43f5e'} />
          <span style={{ color: isConnected ? '#10b981' : '#f43f5e', fontWeight: '600' }}>
            {isConnected ? 'Real-time WebSocket Live' : 'Disconnected'}
          </span>
        </div>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src={user.profilePicture || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt="Profile"
                style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid var(--primary)' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#fff' }}>{user.name}</span>
                <span className={`badge ${user.role === 'Admin' ? 'badge-danger' : user.role === 'Resident' ? 'badge-info' : 'badge-warning'}`} style={{ width: 'max-content', fontSize: '0.65rem' }}>
                  {user.role}
                </span>
              </div>
            </div>

            <button onClick={logout} className="btn btn-secondary btn-sm" title="Logout">
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
};
