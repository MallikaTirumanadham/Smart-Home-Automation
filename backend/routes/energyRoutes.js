const express = require('express');
const { getEnergyAnalytics, createEnergyLog } = require('../controllers/energyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/analytics', getEnergyAnalytics);
router.post('/log', createEnergyLog);

module.exports = router;
