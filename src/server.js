require('dotenv').config();

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = require('./app');
const connectDB = require('./config/database');

// DB
connectDB();

// Security middlewares compatible with Express 5
// NOTE: express-mongo-sanitize and xss-clean were removed — they mutate
// req.query which is read-only in Express 5 and crash every request.
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// loan routes (were missing in app.js)
app.use('/api/loans', require('./routes/loan.routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
