import React, { useState } from 'react';
import { Modal } from '../common/Modal';

export const AddRoutineModal = ({ isOpen, onClose, devices, onAdd }) => {
  const [name, setName] = useState('');
  const [triggerType, setTriggerType] = useState('time');
  const [time, setTime] = useState('22:00');
  const [threshold, setThreshold] = useState(28);
  const [targetDeviceId, setTargetDeviceId] = useState(devices[0]?._id || '');
  const [command, setCommand] = useState('turn_off');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !targetDeviceId) return;

    onAdd({
      name,
      triggerType,
      triggerCondition: {
        time,
        sensorType: 'temperature',
        operator: '>',
        threshold: parseInt(threshold)
      },
      actions: [
        {
          deviceId: targetDeviceId,
          command
        }
      ]
    });
    setName('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Automation Routine Rule">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Routine Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Turn off bedroom lights at 10 PM"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Trigger Type</label>
          <select className="form-select" value={triggerType} onChange={(e) => setTriggerType(e.target.value)}>
            <option value="time">Time Schedule Trigger</option>
            <option value="sensor">Temperature Sensor Trigger (&gt; threshold)</option>
          </select>
        </div>

        {triggerType === 'time' ? (
          <div className="form-group">
            <label>Scheduled Execution Time</label>
            <input
              type="time"
              className="form-input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        ) : (
          <div className="form-group">
            <label>Temperature Threshold (°C)</label>
            <input
              type="number"
              className="form-input"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
            />
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '10px' }}>
          <div className="form-group">
            <label>Target Device</label>
            <select className="form-select" value={targetDeviceId} onChange={(e) => setTargetDeviceId(e.target.value)}>
              {devices.map((d) => (
                <option key={d._id} value={d._id}>{d.name} ({d.room})</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Action Command</label>
            <select className="form-select" value={command} onChange={(e) => setCommand(e.target.value)}>
              <option value="turn_on">Turn Power ON</option>
              <option value="turn_off">Turn Power OFF</option>
              <option value="lock">Lock Security Door</option>
              <option value="unlock">Unlock Door</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary">Create Routine</button>
        </div>
      </form>
    </Modal>
  );
};
