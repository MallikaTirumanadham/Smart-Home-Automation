const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: ['light', 'fan', 'door', 'ac', 'camera', 'thermostat']
    },
    room: {
      type: String,
      required: true,
      enum: ['Living Room', 'Bedroom', 'Kitchen', 'Garage', 'Outdoor', 'Office']
    },
    status: {
      state: { type: String, enum: ['on', 'off'], default: 'off' },
      brightness: { type: Number, min: 0, max: 100, default: 80 },
      speed: { type: Number, min: 1, max: 5, default: 3 },
      targetTemp: { type: Number, min: 16, max: 30, default: 22 },
      isLocked: { type: Boolean, default: true },
      cameraFeedUrl: {
        type: String,
        default: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop'
      }
    },
    energyWatts: { type: Number, default: 60 },
    connectionStatus: { type: String, enum: ['online', 'offline'], default: 'online' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    permittedGuests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    firmwareVersion: { type: String, default: 'v2.4.1' },
    lastUpdated: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Device', deviceSchema);
