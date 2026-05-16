const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

const {
    getDashboardStats
} = require('../controllers/dashboard.controller');

router.get(
    '/',
    authMiddleware,
    roleMiddleware(
        'super_admin',
        'finance_manager',
        'loan_officer'
    ),
    getDashboardStats
);

module.exports = router;