const express = require('express');

const router = express.Router();

const {
    getAuditLogs
} = require('../controllers/audit.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// ADMIN ONLY
router.get(
    '/',
    verifyToken,
    verifyAdmin,
    getAuditLogs
);

module.exports = router;