const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');
const upload =
require('../middleware/upload.middleware');


const {

    createPayment,
    getMyPayments,
    verifyPayment,
    getLoanPayments

} = require('../controllers/payment.controller');

router.post(
    '/create',

    authMiddleware,

    upload.single('payment_proof'),

    createPayment
);


// CUSTOMER PAYMENT
router.post(
    '/',
    authMiddleware,
    roleMiddleware('customer'),
    createPayment
);


// CUSTOMER HISTORY
router.get(
    '/my',
    authMiddleware,
    roleMiddleware('customer'),
    getMyPayments
);


// ADMIN VIEW LOAN PAYMENTS
router.get(
    '/loan/:loanId',
    authMiddleware,
    roleMiddleware(
        'super_admin',
        'finance_manager'
    ),
    getLoanPayments
);
router.put(
    '/verify/:id',

    authMiddleware,

    roleMiddleware(
        'admin',
        'finance_officer'
    ),

    verifyPayment
);

module.exports = router;