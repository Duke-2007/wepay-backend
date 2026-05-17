const express = require('express');

const router = express.Router();

const {
    createLoan,
    getMyLoans,
    getAllLoans,
    updateApplicationStatus
} = require('../controllers/loan.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// ==========================
// USER ROUTES
// ==========================

// CREATE LOAN
router.post(
    '/',
    verifyToken,
    createLoan
);

// GET MY LOANS
router.get(
    '/my',
    verifyToken,
    getMyLoans
);


// ==========================
// ADMIN ROUTES
// ==========================

// GET ALL LOANS
router.get(
    '/',
    verifyToken,
    verifyAdmin,
    getAllLoans
);

// UPDATE LOAN STATUS
router.put(
    '/:id/status',
    verifyToken,
    verifyAdmin,
    updateApplicationStatus
);


module.exports = router;