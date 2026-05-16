const Application = require('../models/Application.model');
const User = require('../models/User.model');

const sendSMS = require('../services/sms.service');
const sendEmail = require('../services/email.service');


// CREATE APPLICATION
const createApplication = async (req, res) => {

    try {

        const {
            bank_name,
            bank_account_name,
            bank_account_number,
            debt_amount,
            monthly_income,
            employment_status,
            collateral_type,
            collateral_value
        } = req.body;

        const application = await Application.create({

            user: req.user.id,

            bank_name,
            bank_account_name,
            bank_account_number,
            debt_amount,
            monthly_income,
            employment_status,
            collateral_type,
            collateral_value

        });

        // OPTIONAL: notify user (SMS + Email)
        const user = await User.findById(req.user.id);

        if (user) {

            await sendSMS(
                user.phone,
                `WEPAY: Your loan application has been received successfully.`
            );

            await sendEmail(
                user.email,
                'Loan Application Received - WEPAY',
                `Hello ${user.fullname}, your loan application was submitted successfully.`
            );

        }

        return res.status(201).json({

            success: true,
            message: 'Application submitted successfully',
            application

        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET MY APPLICATIONS
const getMyApplications = async (req, res) => {

    try {

        const applications = await Application.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            applications
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET ALL APPLICATIONS (ADMIN)
const getAllApplications = async (req, res) => {

    try {

        const applications = await Application.find()
            .populate('user', 'fullname email phone')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            applications
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// UPDATE STATUS (MAIN FIXED PART)
const updateApplicationStatus = async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        const application = await Application.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        // GET USER FOR NOTIFICATIONS
        const user = await User.findById(application.user);

        if (user) {

            // SMS NOTIFICATION
            await sendSMS(
                user.phone,
                `WEPAY: Your loan application has been ${status}.`
            );

            // EMAIL NOTIFICATION
            await sendEmail(
                user.email,
                'Loan Application Update - WEPAY',
                `Hello ${user.fullname}, your application status is now: ${status}.`
            );
        }

        return res.status(200).json({
            success: true,
            message: `Application ${status} successfully`,
            application
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {

    createApplication,
    getMyApplications,
    getAllApplications,
    updateApplicationStatus

};