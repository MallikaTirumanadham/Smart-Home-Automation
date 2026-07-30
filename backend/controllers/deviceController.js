const Device = require('../models/Device');
const AuditLog = require('../models/AuditLog');


exports.getDevices = async (req, res, next) => {
  try {
    const { room, type, connectionStatus, search } = req.query;

    let query = {};

    
    if (req.user.role === 'Guest') {
      // Guests only see permitted devices
      query._id = { $in: req.user.permittedDeviceIds || [] };
    } else if (req.user.role === 'Resident') {
      query.owner = req.user._id;
    }
    // Admin sees all devices

    if (room && room !== 'All') query.room = room;
    if (type && type !== 'All') query.type = type;
    if (connectionStatus && connectionStatus !== 'All') query.connectionStatus = connectionStatus;
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const devices = await Device.find(query).populate('owner', 'name email');

    res.json({ success: true, count: devices.length, devices });
  } catch (error) {
    next(error);
  }
};


exports.getDeviceById = async (req, res, next) => {
  try {
    const device = await Device.findById(req.params.id);
    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }
    res.json({ success: true, device });
  } catch (error) {
    next(error);
  }
};


exports.createDevice = async (req, res, next) => {
  try {
    const { name, type, room, energyWatts, firmwareVersion } = req.body;

    const device = await Device.create({
      name,
      type,
      room,
      energyWatts: energyWatts || 60,
      firmwareVersion: firmwareVersion || 'v2.4.1',
      owner: req.user._id,
      status: {
        state: 'off',
        brightness: 80,
        speed: 3,
        targetTemp: 22,
        isLocked: true,
        cameraFeedUrl: type === 'camera'
          ? 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop'
          : ''
      }
    });

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'DEVICE_ADDED',
      category: 'DEVICE',
      details: `Added new ${type} device '${name}' to ${room}`
    });

    // Broadcast Socket event
    if (req.io) {
      req.io.emit('device:added', device);
    }

    res.status(201).json({ success: true, device });
  } catch (error) {
    next(error);
  }
};


exports.updateDevice = async (req, res, next) => {
  try {
    let device = await Device.findById(req.params.id);

    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }

    // Permission check for Guest
    if (req.user.role === 'Guest') {
      const allowed = req.user.permittedDeviceIds?.some(id => id.toString() === device._id.toString());
      if (!allowed) {
        return res.status(403).json({ success: false, message: 'Guests are not authorized to control this device' });
      }
    }

    if (req.body.name) device.name = req.body.name;
    if (req.body.room) device.room = req.body.room;
    if (req.body.connectionStatus) device.connectionStatus = req.body.connectionStatus;
    if (req.body.energyWatts) device.energyWatts = req.body.energyWatts;

    if (req.body.status) {
      device.status = {
        ...device.status,
        ...req.body.status
      };
    }

    device.lastUpdated = Date.now();
    await device.save();

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'DEVICE_TOGGLED',
      category: 'DEVICE',
      details: `${req.user.name} toggled '${device.name}' status state=${device.status.state}`
    });

    // Broadcast Socket event
    if (req.io) {
      req.io.emit('device:updated', device);
    }

    res.json({ success: true, device });
  } catch (error) {
    next(error);
  }
};


exports.deleteDevice = async (req, res, next) => {
  try {
    const device = await Device.findById(req.params.id);

    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }

    await device.deleteOne();

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'DEVICE_DELETED',
      category: 'DEVICE',
      details: `Deleted device '${device.name}'`
    });

    if (req.io) {
      req.io.emit('device:deleted', { id: req.params.id });
    }

    res.json({ success: true, message: 'Device removed successfully' });
  } catch (error) {
    next(error);
  }
};
