const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

const {
    generateMonthlyReport
} = require('../controllers/report.controller');

router.get(
    '/monthly',
    authMiddleware,
    roleMiddleware(
        'super_admin',
        'finance_manager'
    ),
    generateMonthlyReport
);

module.exports = router;