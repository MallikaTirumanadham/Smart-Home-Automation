const EnergyLog = require('../models/EnergyLog');
const Device = require('../models/Device');


exports.getEnergyAnalytics = async (req, res, next) => {
  try {
    const { timeframe } = req.query; // 'day', 'week', 'month'

    let query = {};
    if (req.user.role === 'Resident') {
      query.userId = req.user._id;
    }

    const logs = await EnergyLog.find(query)
      .sort({ timestamp: -1 })
      .limit(100)
      .populate('deviceId', 'name type room');

    // Aggregate telemetry by room
    const roomBreakdown = {};
    let totalKwh = 0;
    let totalCost = 0;

    logs.forEach(log => {
      totalKwh += log.kwh;
      totalCost += log.cost;
      const room = log.room || 'General';
      roomBreakdown[room] = (roomBreakdown[room] || 0) + log.kwh;
    });

    const formattedRoomData = Object.keys(roomBreakdown).map(r => ({
      room: r,
      kwh: parseFloat(roomBreakdown[r].toFixed(2))
    }));

    // Mock hourly time series for interactive chart rendering
    const timeSeries = [
      { time: '00:00', kwh: 1.2, cost: 0.18 },
      { time: '04:00', kwh: 0.8, cost: 0.12 },
      { time: '08:00', kwh: 3.5, cost: 0.52 },
      { time: '12:00', kwh: 2.8, cost: 0.42 },
      { time: '16:00', kwh: 4.1, cost: 0.61 },
      { time: '20:00', kwh: 5.6, cost: 0.84 }
    ];

    res.json({
      success: true,
      summary: {
        totalKwh: parseFloat(totalKwh.toFixed(2)),
        totalCost: parseFloat(totalCost.toFixed(2)),
        averageWatts: 420,
        activeDevicesCount: await Device.countDocuments({ 'status.state': 'on' })
      },
      roomBreakdown: formattedRoomData,
      timeSeries,
      recentLogs: logs.slice(0, 15)
    });
  } catch (error) {
    next(error);
  }
};


exports.createEnergyLog = async (req, res, next) => {
  try {
    const { deviceId, kwh, cost, room } = req.body;

    const energyLog = await EnergyLog.create({
      deviceId,
      userId: req.user._id,
      kwh,
      cost,
      room: room || 'Living Room'
    });

    if (req.io) {
      req.io.emit('energy:telemetry', energyLog);
    }

    res.status(201).json({ success: true, energyLog });
  } catch (error) {
    next(error);
  }
};
