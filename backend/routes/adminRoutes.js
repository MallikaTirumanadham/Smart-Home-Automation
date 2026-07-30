const express = require('express');
const { getDiagnostics, getAuditLogs, getUsers, updateUserRole } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorize('Admin'));

router.get('/diagnostics', getDiagnostics);
router.get('/audit-logs', getAuditLogs);
router.get('/users', getUsers);
router.put('/users/:id', updateUserRole);

module.exports = router;
