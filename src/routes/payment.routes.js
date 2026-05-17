const express = require('express');

const router = express.Router();

const {
    createPayment,
    verifyPayment,
    getMyPayments,
    getLoanPayments
} = require('../controllers/payment.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// ==========================
// USER ROUTES
// ==========================

// CREATE PAYMENT
router.post(
    '/',
    verifyToken,
    createPayment
);

// GET MY PAYMENTS
router.get(
    '/my',
    verifyToken,
    getMyPayments
);


// ==========================
// ADMIN ROUTES
// ==========================

// GET LOAN PAYMENTS
router.get(
    '/loan/:loanId',
    verifyToken,
    verifyAdmin,
    getLoanPayments
);

// VERIFY PAYMENT
router.put(
    '/:id/verify',
    verifyToken,
    verifyAdmin,
    verifyPayment
);

module.exports = router;