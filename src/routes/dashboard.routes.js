const express = require('express');

const router = express.Router();

const {
    getDashboardStats
} = require('../controllers/dashboard.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// ADMIN DASHBOARD
router.get(
    '/admin',
    verifyToken,
    verifyAdmin,
    getDashboardStats
);


// USER DASHBOARD
router.get(
    '/user',
    verifyToken,
    getDashboardStats
);

module.exports = router;