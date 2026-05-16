const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

const {
    getAuditLogs
} = require('../controllers/audit.controller');

router.get(
    '/',
    authMiddleware,
    roleMiddleware('super_admin','finance_manager'),
    getAuditLogs
);

module.exports = router;