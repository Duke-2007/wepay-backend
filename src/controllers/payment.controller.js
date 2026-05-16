const Payment = require('../models/Payment.model');

const Application =
require('../models/Application.model');

const createAuditLog =
require('../services/audit.service');

const sendEmail =
require('../services/email.service');

const sendSMS =
require('../services/sms.service');



// ==========================
// CREATE PAYMENT
// ==========================
const createPayment = async (req, res) => {

    try {

        const {
            loan_id,
            amount,
            payment_method,
            transaction_ref,
            phone_number,
            network
        } = req.body;

        // FIND LOAN
        const loan =
        await Application.findById(loan_id);

        if (!loan) {

            return res.status(404).json({
                success: false,
                message: 'Loan not found'
            });

        }

        // CHECK BALANCE
        if (amount > loan.remaining_balance) {

            return res.status(400).json({
                success: false,
                message: 'Amount exceeds remaining balance'
            });

        }

        // CREATE PAYMENT
        const payment =
        await Payment.create({

            user: req.user.id,

            loan: loan_id,

            amount,

            payment_method,

            transaction_ref,

            phone_number,

            network,

            payment_proof: req.file?.path,

            verification_status: 'pending'

        });

        // AUDIT LOG
        await createAuditLog({

            user: req.user.id,

            action: 'CREATE_PAYMENT',

            description:
            `Payment request of ${amount} submitted`,

            ip_address: req.ip,

            module: 'PAYMENT'

        });

        // EMAIL
        await sendEmail(

            req.user.email,

            'Payment Submitted - WEPAY',

            `Your payment request of ${amount} RWF has been submitted and is pending verification.`

        );

        // SMS
        await sendSMS(

            req.user.phone,

            `WEPAY: Payment request of ${amount} RWF submitted successfully. Waiting for admin verification.`

        );

        return res.status(201).json({

            success: true,

            message:
            'Payment submitted successfully. Waiting for verification.',

            payment

        });

    }
    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================
// VERIFY PAYMENT
// ==========================
const verifyPayment = async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        const payment =
        await Payment.findById(id);

        if (!payment) {

            return res.status(404).json({
                success: false,
                message: 'Payment not found'
            });

        }

        // UPDATE STATUS
        payment.verification_status = status;

        await payment.save();

        // IF APPROVED
        if (status === 'approved') {

            const loan =
            await Application.findById(payment.loan);

            loan.remaining_balance -= payment.amount;

            if (loan.remaining_balance <= 0) {

                loan.remaining_balance = 0;

                loan.status = 'completed';

            }

            await loan.save();

        }

        return res.status(200).json({

            success: true,

            message: `Payment ${status} successfully`

        });

    }
    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================
// GET MY PAYMENTS
// ==========================
const getMyPayments = async (req, res) => {

    try {

        const payments =
        await Payment.find({

            user: req.user.id

        }).populate('loan');

        return res.status(200).json({

            success: true,

            payments

        });

    }
    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================
// GET LOAN PAYMENTS
// ==========================
const getLoanPayments = async (req, res) => {

    try {

        const payments =
        await Payment.find({

            loan: req.params.loanId

        }).populate('user');

        return res.status(200).json({

            success: true,

            payments

        });

    }
    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================
// EXPORTS
// ==========================
module.exports = {

    createPayment,

    verifyPayment,

    getMyPayments,

    getLoanPayments

};