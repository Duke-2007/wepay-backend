const Application = require('../models/Application.model');


// CREATE LOAN
const createLoan = async (req, res) => {

    try {

        const loan = await Application.create({

            user: req.user.id,

            bank_name: req.body.bank_name,
            bank_account_name: req.body.bank_account_name,
            bank_account_number: req.body.bank_account_number,
            debt_amount: req.body.debt_amount,
            monthly_income: req.body.monthly_income,
            employment_status: req.body.employment_status,
            collateral_type: req.body.collateral_type,
            collateral_value: req.body.collateral_value,

            remaining_balance: req.body.debt_amount,
            status: 'pending'

        });

        return res.status(201).json({
            success: true,
            message: 'Loan created successfully',
            loan
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET MY LOANS
const getMyLoans = async (req, res) => {

    try {

        const loans = await Application.find({
            user: req.user.id
        });

        return res.status(200).json({
            success: true,
            loans
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET ALL LOANS (ADMIN)
const getAllLoans = async (req, res) => {

    try {

        const loans = await Application.find()
            .populate('user', 'fullname email phone')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            loans
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
const updateApplicationStatus =
async(req,res)=>{

    try{

        const { id } = req.params;

        const { status } = req.body;

        const application =
        await Application.findByIdAndUpdate(

            id,

            { status },

            { new:true }

        );

        if(!application){

            return res.status(404).json({
                success:false,
                message:'Application not found'
            });

        }

        return res.status(200).json({

            success:true,

            message:`Application ${status}`,

            application

        });

    }
    catch(error){

        return res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


module.exports = {
    createLoan,
    getMyLoans,
    getAllLoans,
    updateApplicationStatus
};