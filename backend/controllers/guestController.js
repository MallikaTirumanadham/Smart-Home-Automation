const GuestAccessKey = require('../models/GuestAccessKey');
const QRCode = require('qrcode');
const crypto = require('crypto');
const AuditLog = require('../models/AuditLog');

// @desc    Generate a temporary QR guest pass code
// @route   POST /api/guests/generate
// @access  Private (Resident, Admin)
exports.generateGuestPass = async (req, res, next) => {
  try {
    const { guestEmail, guestName, permittedDevices, durationHours } = req.body;

    const accessCode = 'PASS-' + crypto.randomBytes(4).toString('hex').toUpperCase();

    const validFrom = new Date();
    const validUntil = new Date(Date.now() + (durationHours || 24) * 60 * 60 * 1000);

    const payloadString = JSON.stringify({
      code: accessCode,
      email: guestEmail,
      host: req.user.email,
      validUntil: validUntil.toISOString()
    });

    const qrCodeDataUrl = await QRCode.toDataURL(payloadString);

    const guestKey = await GuestAccessKey.create({
      accessCode,
      guestEmail,
      guestName: guestName || 'Guest User',
      hostResident: req.user._id,
      permittedDevices: permittedDevices || [],
      qrCodeDataUrl,
      validFrom,
      validUntil,
      status: 'active'
    });

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'GUEST_PASS_GENERATED',
      category: 'GUEST',
      details: `Generated ${durationHours || 24}h QR Guest Pass (${accessCode}) for ${guestEmail}`
    });

    res.status(201).json({ success: true, guestKey });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all guest keys issued by host or all for Admin
// @route   GET /api/guests/passes
// @access  Private (Resident, Admin)
exports.getIssuedPasses = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role === 'Resident') {
      query.hostResident = req.user._id;
    }

    const passes = await GuestAccessKey.find(query)
      .populate('permittedDevices', 'name type room')
      .populate('hostResident', 'name email');

    res.json({ success: true, count: passes.length, passes });
  } catch (error) {
    next(error);
  }
};

// @desc    Validate access key via code or QR payload
// @route   POST /api/guests/validate
// @access  Public
exports.validateGuestPass = async (req, res, next) => {
  try {
    const { accessCode } = req.body;

    const guestKey = await GuestAccessKey.findOne({ accessCode })
      .populate('permittedDevices')
      .populate('hostResident', 'name email phone');

    if (!guestKey) {
      return res.status(404).json({ success: false, message: 'Invalid access key' });
    }

    if (new Date() > new Date(guestKey.validUntil)) {
      guestKey.status = 'expired';
      await guestKey.save();
      return res.status(403).json({ success: false, message: 'Access key has expired', status: 'expired' });
    }

    if (guestKey.status === 'revoked') {
      return res.status(403).json({ success: false, message: 'Access key has been revoked', status: 'revoked' });
    }

    // Log validation
    guestKey.accessLogs.push({
      action: 'KEY_VALIDATED',
      timestamp: new Date()
    });
    await guestKey.save();

    res.json({
      success: true,
      message: 'Access pass validated successfully',
      guestKey
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Revoke a guest pass
// @route   PUT /api/guests/passes/:id/revoke
// @access  Private (Resident, Admin)
exports.revokeGuestPass = async (req, res, next) => {
  try {
    const pass = await GuestAccessKey.findById(req.params.id);
    if (!pass) {
      return res.status(404).json({ success: false, message: 'Pass not found' });
    }

    pass.status = 'revoked';
    await pass.save();

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'GUEST_PASS_REVOKED',
      category: 'GUEST',
      details: `Revoked QR Guest Pass ${pass.accessCode}`
    });

    res.json({ success: true, message: 'Guest pass revoked successfully', pass });
  } catch (error) {
    next(error);
  }
};
