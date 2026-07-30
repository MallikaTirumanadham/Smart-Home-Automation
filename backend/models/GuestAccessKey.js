const mongoose = require('mongoose');

const guestAccessKeySchema = new mongoose.Schema(
  {
    accessCode: { type: String, required: true, unique: true },
    guestEmail: { type: String, required: true },
    guestName: { type: String, required: true },
    hostResident: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    permittedDevices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Device' }],
    qrCodeDataUrl: { type: String, required: true },
    validFrom: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
    status: { type: String, enum: ['active', 'expired', 'revoked'], default: 'active' },
    accessLogs: [
      {
        timestamp: { type: Date, default: Date.now },
        action: { type: String, required: true },
        deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device' }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('GuestAccessKey', guestAccessKeySchema);
