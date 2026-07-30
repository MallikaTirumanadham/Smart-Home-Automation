import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Shield, Home, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DemoAccountBanner = () => {
  const { user, loginAsDemo } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSwitch = async (role) => {
    try {
      await loginAsDemo(role);
      if (role === 'Admin') navigate('/admin');
      else if (role === 'Guest') navigate('/guest');
      else navigate('/resident');
    } catch (err) {
      console.error('Switch error', err);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(90deg, rgba(30, 58, 138, 0.9) 0%, rgba(88, 28, 135, 0.9) 100%)',
      padding: '8px 24px',
      display: 'flex',
      alignItems: 'center',
      justify: 'space-between',
      fontSize: '0.85rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      flexWrap: 'wrap',
      gap: '10px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500' }}>
        <span className="badge badge-info">Evaluation Demo Bar</span>
        <span>Current active session: <strong>{user ? `${user.name} (${user.role})` : 'Not Logged In'}</strong></span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Quick Switch Demo Role:</span>
        <button
          onClick={() => handleSwitch('Admin')}
          className={`btn btn-sm ${user?.role === 'Admin' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <Shield size={14} /> Admin
        </button>
        <button
          onClick={() => handleSwitch('Resident')}
          className={`btn btn-sm ${user?.role === 'Resident' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <Home size={14} /> Resident
        </button>
        <button
          onClick={() => handleSwitch('Guest')}
          className={`btn btn-sm ${user?.role === 'Guest' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <UserCheck size={14} /> Guest
        </button>
      </div>
    </div>
  );
};
