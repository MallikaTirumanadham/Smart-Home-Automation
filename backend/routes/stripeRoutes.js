const express = require('express');
const { createCheckoutSession, getMySubscription, handleWebhook } = require('../controllers/stripeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create-checkout-session', protect, createCheckoutSession);
router.get('/my-subscription', protect, getMySubscription);
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
