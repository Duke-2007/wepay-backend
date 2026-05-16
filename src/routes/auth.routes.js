const express = require('express');

const router = express.Router();

const {
    register,
    login,
    verifyOtp,
    refreshToken,
    registerAdmin
} = require('../controllers/auth.controller');

router.post('/register', register);

router.post('/login', login);

router.post('/verify-otp', verifyOtp);

router.post('/refresh-token', refreshToken);

router.post('/admin/register', registerAdmin);

module.exports = router;