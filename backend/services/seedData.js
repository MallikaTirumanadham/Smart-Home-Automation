const User = require('../models/User');
const Device = require('../models/Device');
const Routine = require('../models/Routine');
const EnergyLog = require('../models/EnergyLog');
const GuestAccessKey = require('../models/GuestAccessKey');
const Subscription = require('../models/Subscription');
const AuditLog = require('../models/AuditLog');
const QRCode = require('qrcode');

const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('[Seed]: Database already contains data. Skipping initial seeding.');
      return;
    }

    console.log('[Seed]: Seeding initial Smart Home Demo Dataset...');

   
    const adminUser = await User.create({
      name: 'Admin Chief',
      email: 'admin@smarthome.io',
      password: 'password123',
      role: 'Admin',
      phone: '+1 (555) 019-2831',
      subscriptionTier: 'Enterprise'
    });

    const residentUser = await User.create({
      name: 'Alex Mercer (Resident)',
      email: 'resident@smarthome.io',
      password: 'password123',
      role: 'Resident',
      phone: '+1 (555) 349-8120',
      subscriptionTier: 'Pro'
    });

    const guestUser = await User.create({
      name: 'Jordan Guest',
      email: 'guest@smarthome.io',
      password: 'password123',
      role: 'Guest',
      phone: '+1 (555) 902-1144'
    });

   
    const devicesData = [
      {
        name: 'Living Room Smart Chandelier',
        type: 'light',
        room: 'Living Room',
        status: { state: 'on', brightness: 85, speed: 3, targetTemp: 22, isLocked: true },
        energyWatts: 60,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.4.1'
      },
      {
        name: 'Master AC Climate Unit',
        type: 'ac',
        room: 'Bedroom',
        status: { state: 'on', targetTemp: 21, speed: 4, brightness: 50, isLocked: true },
        energyWatts: 1400,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.4.1'
      },
      {
        name: 'Front Porch Smart Deadbolt',
        type: 'door',
        room: 'Outdoor',
        status: { state: 'on', isLocked: true, brightness: 100, targetTemp: 22 },
        energyWatts: 15,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.4.0'
      },
      {
        name: 'Kitchen Ventilation Ceiling Fan',
        type: 'fan',
        room: 'Kitchen',
        status: { state: 'off', speed: 2, brightness: 60, targetTemp: 22, isLocked: true },
        energyWatts: 75,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.3.9'
      },
      {
        name: 'Driveway HD Security Cam',
        type: 'camera',
        room: 'Outdoor',
        status: {
          state: 'on',
          isLocked: true,
          cameraFeedUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop'
        },
        energyWatts: 25,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.5.0'
      },
      {
        name: 'Garage Smart Door Gate',
        type: 'door',
        room: 'Garage',
        status: { state: 'off', isLocked: true, brightness: 0, targetTemp: 22 },
        energyWatts: 120,
        connectionStatus: 'online',
        owner: residentUser._id,
        firmwareVersion: 'v2.4.1'
      }
    ];

    const createdDevices = await Device.insertMany(devicesData);

   
    await Routine.create({
      name: 'Nighttime Security Lock & Lights Out',
      triggerType: 'time',
      triggerCondition: { time: '22:30' },
      actions: [
        { deviceId: createdDevices[0]._id, command: 'turn_off' },
        { deviceId: createdDevices[2]._id, command: 'lock' },
        { deviceId: createdDevices[1]._id, command: 'set_temp', value: 24 }
      ],
      createdBy: residentUser._id,
      isActive: true
    });

    await Routine.create({
      name: 'Cool Kitchen Hot Alert Routine',
      triggerType: 'sensor',
      triggerCondition: { sensorType: 'temperature', operator: '>', threshold: 28 },
      actions: [
        { deviceId: createdDevices[3]._id, command: 'turn_on' }
      ],
      createdBy: residentUser._id,
      isActive: true
    });

    
    const energyLogs = [
      { deviceId: createdDevices[0]._id, userId: residentUser._id, room: 'Living Room', kwh: 2.4, cost: 0.36 },
      { deviceId: createdDevices[1]._id, userId: residentUser._id, room: 'Bedroom', kwh: 12.8, cost: 1.92 },
      { deviceId: createdDevices[3]._id, userId: residentUser._id, room: 'Kitchen', kwh: 1.1, cost: 0.16 },
      { deviceId: createdDevices[4]._id, userId: residentUser._id, room: 'Outdoor', kwh: 0.6, cost: 0.09 }
    ];
    await EnergyLog.insertMany(energyLogs);

    
    const accessCode = 'PASS-GUEST-DEMO-2026';
    const qrCodeDataUrl = await QRCode.toDataURL(JSON.stringify({
      code: accessCode,
      email: guestUser.email,
      host: residentUser.email,
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    }));

    await GuestAccessKey.create({
      accessCode,
      guestEmail: guestUser.email,
      guestName: guestUser.name,
      hostResident: residentUser._id,
      permittedDevices: [createdDevices[0]._id, createdDevices[2]._id], // Living room light & deadbolt
      qrCodeDataUrl,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000),
      status: 'active'
    });

    
    await Subscription.create({
      user: residentUser._id,
      plan: 'Pro',
      amount: 19,
      stripeCustomerId: 'cus_demo_resident_123',
      stripeSubscriptionId: 'sub_demo_resident_456',
      status: 'active',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });

    
    await AuditLog.create({
      user: adminUser._id,
      userName: adminUser.name,
      userRole: 'Admin',
      action: 'SYSTEM_INITIALIZED',
      category: 'SYSTEM',
      details: 'Smart Home Automation platform seeded with default demonstration datasets'
    });

    console.log('✅ [Seed]: Smart Home Demo Dataset Seeded Successfully!');
  } catch (error) {
    console.error('❌ [Seed Error]:', error.message);
  }
};

module.exports = seedData;
