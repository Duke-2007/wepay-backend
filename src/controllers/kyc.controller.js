const Kyc = require('../models/Kyc.model');


// UPLOAD KYC
const uploadKyc = async (req, res) => {

    try {

        const kyc = await Kyc.create({

            user: req.user.id,

            national_id_front:
            req.files['national_id_front'][0].path,

            national_id_back:
            req.files['national_id_back'][0].path,

            selfie_photo:
            req.files['selfie_photo'][0].path,

            bank_statement:
            req.files['bank_statement'][0].path

        });

        return res.status(201).json({
            success: true,
            message: 'KYC uploaded successfully',
            kyc
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET MY KYC
const getMyKyc = async (req, res) => {

    const kyc = await Kyc.findOne({
        user: req.user.id
    });

    return res.status(200).json({
        success: true,
        kyc
    });

};


// ADMIN REVIEW KYC
const reviewKyc = async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        const kyc =
        await Kyc.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            message: `KYC ${status}`,
            kyc
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {
    uploadKyc,
    getMyKyc,
    reviewKyc
};