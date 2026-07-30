const express = require('express');
const { body } = require('express-validator');
const { generateGuestPass, getIssuedPasses, validateGuestPass, revokeGuestPass } = require('../controllers/guestController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();


router.post(
  '/validate',
  [
    body('accessCode', 'Access code is required').not().isEmpty(),
    validate
  ],
  validateGuestPass
);


router.use(protect);

router.post(
  '/generate',
  authorize('Admin', 'Resident'),
  [
    body('guestEmail', 'Valid guest email is required').isEmail(),
    validate
  ],
  generateGuestPass
);

router.get('/passes', authorize('Admin', 'Resident'), getIssuedPasses);
router.put('/passes/:id/revoke', authorize('Admin', 'Resident'), revokeGuestPass);

module.exports = router;
