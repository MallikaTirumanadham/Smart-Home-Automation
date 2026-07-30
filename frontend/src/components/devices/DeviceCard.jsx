import React, { useState } from 'react';
import {
  Lightbulb,
  Fan,
  Lock,
  Unlock,
  Thermometer,
  Video,
  Trash2
} from "lucide-react";

export const DeviceCard = ({ device, onToggle, onUpdate, onDelete, isGuest = false }) => {
  const [loading, setLoading] = useState(false);

  const getDeviceIcon = () => {
    switch (device.type) {
      case 'light': return <Lightbulb size={24} color={device.status.state === 'on' ? '#f59e0b' : '#9ca3af'} />;
      case 'fan': return <Fan size={24} color={device.status.state === 'on' ? '#3b82f6' : '#9ca3af'} className={device.status.state === 'on' ? 'spin-icon' : ''} />;
      case 'door': return device.status.isLocked ? <Lock size={24} color="#f43f5e" /> : <Unlock size={24} color="#10b981" />;
      case 'ac':
      case 'thermostat': return <Thermostat size={24} color={device.status.state === 'on' ? '#06b6d4' : '#9ca3af'} />;
      case 'camera': return <Video size={24} color="#10b981" />;
      default: return <Lightbulb size={24} />;
    }
  };

  const handleStateToggle = async () => {
    setLoading(true);
    const newState = device.status.state === 'on' ? 'off' : 'on';
    await onToggle(device._id, { status: { ...device.status, state: newState } });
    setLoading(false);
  };

  const handleLockToggle = async () => {
    setLoading(true);
    await onUpdate(device._id, { status: { ...device.status, isLocked: !device.status.isLocked } });
    setLoading(false);
  };

  const handleTempChange = async (delta) => {
    const newTemp = Math.min(30, Math.max(16, (device.status.targetTemp || 22) + delta));
    await onUpdate(device._id, { status: { ...device.status, targetTemp: newTemp } });
  };

  const handleSpeedChange = async (newSpeed) => {
    await onUpdate(device._id, { status: { ...device.status, speed: newSpeed } });
  };

  const handleBrightnessChange = async (e) => {
    const val = parseInt(e.target.value);
    await onUpdate(device._id, { status: { ...device.status, brightness: val } });
  };

  return (
    <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: device.status.state === 'on' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${device.status.state === 'on' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {getDeviceIcon()}
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', color: '#fff', fontWeight: '600', margin: 0 }}>{device.name}</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{device.room} • {device.energyWatts}W</span>
          </div>
        </div>

        {/* Master Power Toggle Button */}
        {device.type !== 'door' && device.type !== 'camera' && (
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={device.status.state === 'on'}
              onChange={handleStateToggle}
              disabled={loading}
            />
            <span className="toggle-slider"></span>
          </label>
        )}
      </div>

      {/* Special Controls per Device Type */}
      {/* 1. Camera Feed Preview */}
      {device.type === 'camera' && (
        <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', position: 'relative', border: '1px solid var(--glass-border)' }}>
          <img
            src={device.status.cameraFeedUrl || 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop'}
            alt="Camera Live Stream"
            style={{ width: '100%', height: '140px', objectFit: 'cover' }}
          />
          <span className="badge badge-success" style={{ position: 'absolute', top: '10px', left: '10px', backdropFilter: 'blur(8px)' }}>
            ● LIVE STREAM 1080P
          </span>
        </div>
      )}

      {/* 2. Door Lock Control */}
      {device.type === 'door' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Status: <strong style={{ color: device.status.isLocked ? '#f43f5e' : '#10b981' }}>{device.status.isLocked ? 'LOCKED' : 'UNLOCKED'}</strong>
          </span>
          <button
            onClick={handleLockToggle}
            className={`btn btn-sm ${device.status.isLocked ? 'btn-danger' : 'btn-primary'}`}
          >
            {device.status.isLocked ? <Lock size={14} /> : <Unlock size={14} />}
            {device.status.isLocked ? 'Unlock Door' : 'Lock Door'}
          </button>
        </div>
      )}

      {/* 3. AC / Thermostat Temperature Controller */}
      {(device.type === 'ac' || device.type === 'thermostat') && device.status.state === 'on' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.2)', padding: '10px 14px', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Target Temp:</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => handleTempChange(-1)} className="btn btn-secondary btn-sm" style={{ width: '28px', height: '28px', padding: 0 }}>-</button>
            <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>{device.status.targetTemp || 22}°C</span>
            <button onClick={() => handleTempChange(1)} className="btn btn-secondary btn-sm" style={{ width: '28px', height: '28px', padding: 0 }}>+</button>
          </div>
        </div>
      )}

      {/* 4. Light Brightness Slider */}
      {device.type === 'light' && device.status.state === 'on' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>Brightness</span>
            <span>{device.status.brightness || 80}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={device.status.brightness || 80}
            onChange={handleBrightnessChange}
            style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
          />
        </div>
      )}

      {/* 5. Fan Speed Selector */}
      {device.type === 'fan' && device.status.state === 'on' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Fan Speed:</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[1, 2, 3, 4, 5].map((spd) => (
              <button
                key={spd}
                onClick={() => handleSpeedChange(spd)}
                className={`btn btn-sm ${device.status.speed === spd ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '4px 8px', fontSize: '0.75rem' }}
              >
                {spd}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Card Footer Info & Delete Action */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '10px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        <span className={`badge ${device.connectionStatus === 'online' ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.65rem' }}>
          {device.connectionStatus}
        </span>
        {!isGuest && onDelete && (
          <button onClick={() => onDelete(device._id)} style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer' }} title="Delete Device">
            <Trash2 size={15} />
          </button>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-icon {
          animation: spin 3s linear infinite;
        }
      `}</style>
    </div>
  );
};
