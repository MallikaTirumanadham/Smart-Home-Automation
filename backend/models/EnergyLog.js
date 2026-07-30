const mongoose = require('mongoose');

const energyLogSchema = new mongoose.Schema(
  {
    deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    room: { type: String, required: true },
    kwh: { type: Number, required: true },
    cost: { type: Number, required: true }, // in USD
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('EnergyLog', energyLogSchema);
