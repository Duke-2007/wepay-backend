const express = require('express');

const router = express.Router();

const {
    generateMonthlyReport
} = require('../controllers/report.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// GENERATE PDF REPORT
router.get(
    '/payments',
    verifyToken,
    verifyAdmin,
    generateMonthlyReport
);

module.exports = router;