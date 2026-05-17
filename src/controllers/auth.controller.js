const User = require('../models/User.model');
const bcrypt = require('bcryptjs');

const otpStore = require('../utils/otp.store');


const {
    generateAccessToken,
    generateRefreshToken
} = require('../utils/generateToken');


// ==========================
// REGISTER
// ==========================
const register = async (req, res) => {

    try {

        const {
            fullname,
            email,
            phone,
            password,
            national_id,
            address
        } = req.body;

        // CHECK USER EXISTS
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // HASH PASSWORD
        const hashedPassword =
        await bcrypt.hash(password, 10);

        // CREATE USER
        const user = await User.create({
            fullname,
            email,
            phone,
            password: hashedPassword,
            national_id,
            address
        });

        return res.status(201).json({
            success: true,
            message: 'Account created successfully',
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================
// LOGIN (SEND OTP)
// ==========================
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // FIND USER
        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        // CHECK PASSWORD
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });

        }

        // GENERATE OTP
        const otp =
        Math.floor(100000 + Math.random() * 900000);

        // STORE OTP
        otpStore.set(user._id.toString(), {

            otp,

            expires:
            Date.now() + 5 * 60 * 1000

        });

        // SEND EMAIL OTP
        const sendEmail =
        require('../services/email.service');

        await sendEmail(

            user.email,

            'WEPAY OTP CODE',

            `Your OTP code is ${otp}`

        );

        return res.status(200).json({

            success: true,
            message: "OTP sent successfully",
            userId: user._id

        });

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ==========================
// VERIFY OTP
// ==========================
const verifyOtp = async (req, res) => {

    try {

        const { userId, otp } = req.body;

        const record = otpStore.get(userId);

        if (!record) {

            return res.status(400).json({
                success: false,
                message: "OTP expired or not found"
            });

        }

        // CHECK EXPIRATION
        if (Date.now() > record.expires) {

            otpStore.delete(userId);

            return res.status(400).json({
                success: false,
                message: "OTP expired"
            });

        }

        // CHECK OTP
        if (parseInt(otp) !== record.otp) {

            return res.status(401).json({
                success: false,
                message: "Invalid OTP"
            });

        }

        // DELETE OTP AFTER SUCCESS
        otpStore.delete(userId);

        // GET USER
        const user =
        await User.findById(userId);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        // GENERATE TOKENS
        const accessToken =
        generateAccessToken(user);

        const refreshToken =
        generateRefreshToken(user);

        return res.status(200).json({

            success: true,
            message: "Login successful",

            accessToken,
            refreshToken,

            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email,
                role: user.role
            }

        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================
// REFRESH TOKEN
// ==========================
const refreshToken = async (req, res) => {

    try {

        const { refreshToken } = req.body;

        if (!refreshToken) {

            return res.status(401).json({
                success: false,
                message: "No refresh token"
            });

        }

        const jwt = require('jsonwebtoken');

        const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_SECRET
        );

        const user =
        await User.findById(decoded.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        const newAccessToken =
        generateAccessToken(user);

        return res.status(200).json({
            success: true,
            accessToken: newAccessToken
        });

    } catch (error) {

        return res.status(403).json({
            success: false,
            message: "Invalid refresh token"
        });

    }

};
const registerAdmin = async (req, res) => {

    try {

        const {
            fullname,
            email,
            password,
            confirm_password,
            admin_secret
        } = req.body;

        // CHECK SECRET
        if (admin_secret !== process.env.ADMIN_SECRET) {

            return res.status(403).json({
                success: false,
                message: 'Invalid admin secret'
            });

        }

        // CHECK PASSWORD MATCH
        if (password !== confirm_password) {

            return res.status(400).json({
                success: false,
                message: 'Passwords do not match'
            });

        }

        // CHECK EXISTING ADMIN
        const existingUser =
        await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: 'Admin already exists'
            });

        }

        // HASH PASSWORD
        const hashedPassword =
        await bcrypt.hash(password, 10);

        // CREATE ADMIN
        const admin = await User.create({

            fullname,
            email,
            password: hashedPassword,
            role: 'admin'

        });

        return res.status(201).json({

            success: true,
            message: 'Admin account created successfully',

            admin: {
                id: admin._id,
                fullname: admin.fullname,
                email: admin.email,
                role: admin.role
            }

        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {
    register,
    login,
    verifyOtp,
    refreshToken,
    registerAdmin
};