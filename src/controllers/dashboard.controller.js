const Application = require('../models/Application.model');
const Payment = require('../models/Payment.model');
const User = require('../models/User.model');

const getDashboardStats = async (req, res) => {

    try {

        // TOTAL USERS
        const totalUsers = await User.countDocuments();

        // TOTAL LOANS
        const totalLoans = await Application.countDocuments();

        // ACTIVE LOANS
        const activeLoans = await Application.countDocuments({
            status: { $ne: 'completed' }
        });

        // COMPLETED LOANS
        const completedLoans = await Application.countDocuments({
            status: 'completed'
        });

        // TOTAL PAYMENTS
        const totalPayments = await Payment.countDocuments();

        // TOTAL REVENUE
        const revenueResult = await Payment.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$amount" }
                }
            }
        ]);

        const totalRevenue =
            revenueResult.length > 0
                ? revenueResult[0].totalRevenue
                : 0;

        return res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalLoans,
                activeLoans,
                completedLoans,
                totalPayments,
                totalRevenue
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
    getDashboardStats
};