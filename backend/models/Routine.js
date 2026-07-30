const mongoose = require('mongoose');

const routineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    triggerType: { type: String, enum: ['time', 'sensor', 'manual'], default: 'time' },
    triggerCondition: {
      time: { type: String, default: '22:00' }, // HH:mm
      sensorType: { type: String, default: 'temperature' },
      operator: { type: String, enum: ['>', '<', '=='], default: '>' },
      threshold: { type: Number, default: 28 }
    },
    actions: [
      {
        deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },
        command: { type: String, enum: ['turn_on', 'turn_off', 'set_temp', 'set_brightness', 'lock', 'unlock'], required: true },
        value: { type: mongoose.Schema.Types.Mixed }
      }
    ],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
    lastExecuted: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Routine', routineSchema);
