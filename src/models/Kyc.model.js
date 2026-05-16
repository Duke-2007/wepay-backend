const mongoose = require('mongoose');

const kycSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },

    national_id_front: {
        type: String
    },

    national_id_back: {
        type: String
    },

    selfie_photo: {
        type: String
    },

    bank_statement: {
        type: String
    },

    status: {
        type: String,
        enum: [
            'pending',
            'approved',
            'rejected'
        ],
        default: 'pending'
    }

}, {
    timestamps: true
});

module.exports =
mongoose.model('Kyc', kycSchema);