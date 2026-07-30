import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { RoutineCard } from '../../components/routines/RoutineCard';
import { AddRoutineModal } from '../../components/routines/AddRoutineModal';
import { AddDeviceModal } from '../../components/devices/AddDeviceModal';
import { Plus, Sliders, Cpu, Play } from 'lucide-react';

export const DeviceConfigurator = () => {
  const [routines, setRoutines] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isDeviceModalOpen, setIsDeviceModalOpen] = useState(false);
  const [isRoutineModalOpen, setIsRoutineModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [rRes, dRes] = await Promise.all([
        api.get('/routines'),
        api.get('/devices')
      ]);
      if (rRes.data.success) setRoutines(rRes.data.routines);
      if (dRes.data.success) setDevices(dRes.data.devices);
    } catch (err) {
      console.error('Failed to load configurator data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleRoutine = async (id, isActive) => {
    try {
      const res = await api.put(`/routines/${id}`, { isActive });
      if (res.data.success) {
        setRoutines((prev) => prev.map((r) => (r._id === id ? res.data.routine : r)));
      }
    } catch (err) {
      console.error('Failed to toggle routine', err);
    }
  };

  const handleExecuteRoutine = async (id) => {
    try {
      const res = await api.post(`/routines/${id}/execute`);
      alert(res.data.message || 'Routine executed!');
    } catch (err) {
      console.error('Execute routine failed', err);
    }
  };

  const handleDeleteRoutine = async (id) => {
    try {
      const res = await api.delete(`/routines/${id}`);
      if (res.data.success) {
        setRoutines((prev) => prev.filter((r) => r._id !== id));
      }
    } catch (err) {
      console.error('Delete routine failed', err);
    }
  };

  const handleAddRoutine = async (newRoutinePayload) => {
    try {
      const res = await api.post('/routines', newRoutinePayload);
      if (res.data.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Add routine failed', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Device & Routine Configurator</h1>
          <p style={{ color: 'var(--text-muted)' }}>Build and schedule custom automation routines (rules) and configure IoT hardware.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => setIsRoutineModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Add Automation Routine Rule
          </button>
        </div>
      </div>

      {/* Routines Grid */}
      <div>
        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '16px' }}>
          Automation Routines ({routines.length})
        </h3>

        {loading ? (
          <div className="glass-card" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading routines...</div>
        ) : routines.length === 0 ? (
          <div className="glass-card" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No automation routines created yet. Click above to configure rules!
          </div>
        ) : (
          <div className="grid-3">
            {routines.map((routine) => (
              <RoutineCard
                key={routine._id}
                routine={routine}
                onToggle={handleToggleRoutine}
                onExecute={handleExecuteRoutine}
                onDelete={handleDeleteRoutine}
              />
            ))}
          </div>
        )}
      </div>

      <AddRoutineModal
        isOpen={isRoutineModalOpen}
        onClose={() => setIsRoutineModalOpen(false)}
        devices={devices}
        onAdd={handleAddRoutine}
      />
    </div>
  );
};
