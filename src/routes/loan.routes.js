const express = require('express');
const router = express.Router();

const {
    createLoan,
    getMyLoans,
    getAllLoans
} = require('../controllers/loan.controller');

const verifyToken =
require('../middleware/verifyToken');

const verifyAdmin =
require('../middleware/verifyAdmin');


// CUSTOMER
router.post('/', verifyToken, createLoan);
router.get('/my', verifyToken, getMyLoans);

// ADMIN
router.get('/', verifyToken, verifyAdmin, getAllLoans);

module.exports = router;