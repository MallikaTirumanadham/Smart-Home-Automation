const Device = require('../models/Device');
const EnergyLog = require('../models/EnergyLog');
const Routine = require('../models/Routine');

const startIoTSimulator = (io) => {
  console.log('⚡ [IoT Simulator Service]: Initialized real-time telemetry ticks (5s loop)...');

  setInterval(async () => {
    try {
      // Find all active 'on' devices
      const activeDevices = await Device.find({ 'status.state': 'on' });

      if (activeDevices.length > 0) {
        // Pick a random device to generate an energy tick log
        const randomDevice = activeDevices[Math.floor(Math.random() * activeDevices.length)];

        const kwhTick = parseFloat((0.05 + Math.random() * 0.15).toFixed(3));
        const costTick = parseFloat((kwhTick * 0.15).toFixed(3));

        const newLog = await EnergyLog.create({
          deviceId: randomDevice._id,
          userId: randomDevice.owner,
          room: randomDevice.room,
          kwh: kwhTick,
          cost: costTick
        });

        // Broadcast telemetry update over WebSockets
        io.emit('energy:telemetry', {
          deviceId: randomDevice._id,
          deviceName: randomDevice.name,
          room: randomDevice.room,
          kwh: kwhTick,
          cost: costTick,
          timestamp: newLog.timestamp
        });
      }

      // Check automated routines condition triggers
      const activeRoutines = await Routine.find({ isActive: true, triggerType: 'sensor' }).populate('actions.deviceId');
      for (const routine of activeRoutines) {
        if (routine.triggerCondition?.sensorType === 'temperature') {
          // Simulate dynamic temp condition check
          const simTemp = 29; // > 28 threshold trigger
          if (simTemp > routine.triggerCondition.threshold) {
            // condition met
            for (const act of routine.actions) {
              const dev = await Device.findById(act.deviceId);
              if (dev && dev.status.state !== 'on') {
                dev.status.state = 'on';
                dev.lastUpdated = Date.now();
                await dev.save();
                io.emit('device:updated', dev);
                io.emit('routine:triggered', { routineName: routine.name, deviceName: dev.name });
              }
            }
          }
        }
      }

      // Broadcast system status heartbeats
      io.emit('system:heartbeat', {
        timestamp: new Date().toISOString(),
        activeDevicesCount: activeDevices.length,
        status: 'Optimal'
      });
    } catch (error) {
      console.warn('[IoT Simulator Tick Warning]:', error.message);
    }
  }, 5000);
};

module.exports = startIoTSimulator;
