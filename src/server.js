require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/database');

// ==========================
// APP INIT
// ==========================
const app = express();

// ==========================
// DATABASE CONNECTION
// ==========================
connectDB();

// ==========================
// SECURITY MIDDLEWARES
// ==========================

// Security headers
app.use(helmet());

// CORS
app.use(cors({
    origin: '*'
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);
// 6a086160e6a234cc9845988d

// Body parser
app.use(express.json());

// ==========================
// ROUTES
// ==========================
const authRoutes = require('./routes/auth.routes');
const loanRoutes = require('./routes/loan.routes');
const paymentRoutes = require('./routes/payment.routes');

app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/payments', paymentRoutes);

// ==========================
// SERVER START
// ==========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});