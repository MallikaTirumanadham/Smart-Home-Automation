const express = require('express');
const { body } = require('express-validator');
const { getRoutines, createRoutine, updateRoutine, executeRoutine, deleteRoutine } = require('../controllers/routineController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect, authorize('Admin', 'Resident'));

router.route('/')
  .get(getRoutines)
  .post(
    [
      body('name', 'Routine name is required').not().isEmpty(),
      body('actions', 'At least one action is required').isArray({ min: 1 }),
      validate
    ],
    createRoutine
  );

router.route('/:id')
  .put(updateRoutine)
  .delete(deleteRoutine);

router.post('/:id/execute', executeRoutine);

module.exports = router;
