import React, { useState } from 'react';
import { Modal } from '../common/Modal';

export const AddDeviceModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('light');
  const [room, setRoom] = useState('Living Room');
  const [energyWatts, setEnergyWatts] = useState(60);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, type, room, energyWatts: parseInt(energyWatts) });
    setName('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register New IoT Smart Device">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Device Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Master Bedroom Chandelier"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label>Device Type</label>
            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="light">Light Bulb / Lamp</option>
              <option value="fan">Ceiling / Standing Fan</option>
              <option value="door">Smart Door Lock</option>
              <option value="ac">Air Conditioner / Thermostat</option>
              <option value="camera">Security Camera</option>
            </select>
          </div>

          <div className="form-group">
            <label>Room Location</label>
            <select className="form-select" value={room} onChange={(e) => setRoom(e.target.value)}>
              <option value="Living Room">Living Room</option>
              <option value="Bedroom">Bedroom</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Garage">Garage</option>
              <option value="Outdoor">Outdoor</option>
              <option value="Office">Office</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Power Rating (Watts)</label>
          <input
            type="number"
            className="form-input"
            value={energyWatts}
            onChange={(e) => setEnergyWatts(e.target.value)}
            min="5"
            max="3000"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary">Register Device</button>
        </div>
      </form>
    </Modal>
  );
};
