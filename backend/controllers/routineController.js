const Routine = require('../models/Routine');
const Device = require('../models/Device');
const AuditLog = require('../models/AuditLog');


exports.getRoutines = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role === 'Resident') {
      query.createdBy = req.user._id;
    }

    const routines = await Routine.find(query)
      .populate('actions.deviceId', 'name type room status')
      .populate('createdBy', 'name email');

    res.json({ success: true, count: routines.length, routines });
  } catch (error) {
    next(error);
  }
};


exports.createRoutine = async (req, res, next) => {
  try {
    const { name, triggerType, triggerCondition, actions } = req.body;

    const routine = await Routine.create({
      name,
      triggerType,
      triggerCondition,
      actions,
      createdBy: req.user._id,
      isActive: true
    });

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'ROUTINE_CREATED',
      category: 'ROUTINE',
      details: `Created routine automation '${name}'`
    });

    res.status(201).json({ success: true, routine });
  } catch (error) {
    next(error);
  }
};


exports.updateRoutine = async (req, res, next) => {
  try {
    let routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    if (req.body.isActive !== undefined) {
      routine.isActive = req.body.isActive;
    }
    if (req.body.name) routine.name = req.body.name;
    if (req.body.triggerCondition) routine.triggerCondition = req.body.triggerCondition;

    await routine.save();

    res.json({ success: true, routine });
  } catch (error) {
    next(error);
  }
};


exports.executeRoutine = async (req, res, next) => {
  try {
    const routine = await Routine.findById(req.params.id).populate('actions.deviceId');
    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    const executionResults = [];

    for (const act of routine.actions) {
      const device = await Device.findById(act.deviceId);
      if (device) {
        if (act.command === 'turn_on') device.status.state = 'on';
        if (act.command === 'turn_off') device.status.state = 'off';
        if (act.command === 'set_temp' && act.value) device.status.targetTemp = act.value;
        if (act.command === 'set_brightness' && act.value) device.status.brightness = act.value;
        if (act.command === 'lock') device.status.isLocked = true;
        if (act.command === 'unlock') device.status.isLocked = false;

        device.lastUpdated = Date.now();
        await device.save();

        if (req.io) req.io.emit('device:updated', device);
        executionResults.push({ device: device.name, command: act.command });
      }
    }

    routine.lastExecuted = Date.now();
    await routine.save();

    await AuditLog.create({
      user: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      action: 'ROUTINE_EXECUTED',
      category: 'ROUTINE',
      details: `Manually executed automation routine '${routine.name}'`
    });

    res.json({ success: true, message: `Routine '${routine.name}' executed successfully`, executionResults });
  } catch (error) {
    next(error);
  }
};


exports.deleteRoutine = async (req, res, next) => {
  try {
    const routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    await routine.deleteOne();
    res.json({ success: true, message: 'Routine deleted' });
  } catch (error) {
    next(error);
  }
};
