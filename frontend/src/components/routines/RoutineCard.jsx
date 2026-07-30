import React, { useState } from 'react';
import { Play, Clock, Zap, CheckCircle, Trash2 } from 'lucide-react';

export const RoutineCard = ({ routine, onToggle, onExecute, onDelete }) => {
  const [executing, setExecuting] = useState(false);

  const handleExecute = async () => {
    setExecuting(true);
    await onExecute(routine._id);
    setExecuting(false);
  };

  return (
    <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(139, 92, 246, 0.15)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6'
          }}>
            {routine.triggerType === 'time' ? <Clock size={20} /> : <Zap size={20} />}
          </div>
          <div>
            <h4 style={{ fontSize: '1rem', color: '#fff', fontWeight: '600', margin: 0 }}>{routine.name}</h4>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Trigger: {routine.triggerType === 'time' ? `Scheduled at ${routine.triggerCondition?.time || '22:00'}` : `Temp ${routine.triggerCondition?.operator} ${routine.triggerCondition?.threshold}°C`}
            </span>
          </div>
        </div>

        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={routine.isActive}
            onChange={() => onToggle(routine._id, !routine.isActive)}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {/* Target Actions List */}
      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px 14px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>AUTOMATED ACTIONS:</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {routine.actions?.map((act, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#e5e7eb' }}>
              <CheckCircle size={14} color="#10b981" />
              <span>{act.deviceId?.name || 'Smart Device'}: <strong style={{ color: 'var(--primary)' }}>{act.command.replace('_', ' ').toUpperCase()}</strong> {act.value ? `(${act.value})` : ''}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '10px' }}>
        <button onClick={handleExecute} disabled={executing} className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
          <Play size={14} color="#10b981" /> {executing ? 'Executing...' : 'Test Run Now'}
        </button>

        {onDelete && (
          <button onClick={() => onDelete(routine._id)} style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer' }}>
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
