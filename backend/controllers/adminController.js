const User = require('../models/User');
const Device = require('../models/Device');
const AuditLog = require('../models/AuditLog');
const Subscription = require('../models/Subscription');


exports.getDiagnostics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDevices = await Device.countDocuments();
    const onlineDevices = await Device.countDocuments({ connectionStatus: 'online' });
    const activeSubscriptions = await Subscription.countDocuments({ status: 'active' });

    const systemMetrics = {
      cpuUsage: Math.floor(15 + Math.random() * 25) + '%',
      ramUsage: Math.floor(40 + Math.random() * 20) + '%',
      activeSockets: 12,
      databaseLatencyMs: Math.floor(12 + Math.random() * 15),
      firmwareDistribution: [
        { version: 'v2.4.1', count: Math.max(1, Math.floor(totalDevices * 0.7)) },
        { version: 'v2.3.0', count: Math.max(0, Math.floor(totalDevices * 0.3)) }
      ],
      partnerManufacturers: [
        { name: 'Philips Hue', status: 'Connected', activeDevices: 8 },
        { name: 'Nest Smart', status: 'Connected', activeDevices: 5 },
        { name: 'Ring Security', status: 'Connected', activeDevices: 4 },
        { name: 'TP-Link Kasa', status: 'Degraded', activeDevices: 2 }
      ]
    };

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalDevices,
        onlineDevices,
        activeSubscriptions
      },
      systemMetrics
    });
  } catch (error) {
    next(error);
  }
};


exports.getAuditLogs = async (req, res, next) => {
  try {
    const { category, search } = req.query;

    let query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (search) {
      query.details = { $regex: search, $options: 'i' };
    }

    const logs = await AuditLog.find(query)
      .sort({ timestamp: -1 })
      .limit(100)
      .populate('user', 'name email role');

    res.json({ success: true, count: logs.length, logs });
  } catch (error) {
    next(error);
  }
};


exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};


exports.updateUserRole = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (req.body.role) user.role = req.body.role;
    if (req.body.subscriptionTier) user.subscriptionTier = req.body.subscriptionTier;

    await user.save();

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'ADMIN_ROLE_UPDATE',
      category: 'SECURITY',
      details: `Updated role of ${user.email} to '${user.role}'`
    });

    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};
