const express = require('express');
const { body } = require('express-validator');
const { getDevices, getDeviceById, createDevice, updateDevice, deleteDevice } = require('../controllers/deviceController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getDevices)
  .post(
    authorize('Admin', 'Resident'),
    [
      body('name', 'Device name is required').not().isEmpty(),
      body('type', 'Valid device type is required').isIn(['light', 'fan', 'door', 'ac', 'camera', 'thermostat']),
      body('room', 'Valid room selection is required').not().isEmpty(),
      validate
    ],
    createDevice
  );

router.route('/:id')
  .get(getDeviceById)
  .put(updateDevice)
  .delete(authorize('Admin', 'Resident'), deleteDevice);

module.exports = router;
