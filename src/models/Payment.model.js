const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    loan:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Application',
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    payment_method:{
    type:String,

    enum:[
        'momo',
        'bank',
        'card',
        'cash',
        'airtel',
        'mtn'
    ],

    default:'momo'
},

    transaction_ref:{
        type:String
    }

},{
    timestamps:true
},
{
    remaining_balance:{
    type:Number,
    default:0
}
},
{
    payment_proof: {
    type: String
},

phone_number: {
    type: String
},

network: {
    type: String,
    enum: ['MTN','AIRTEL']
},

verification_status: {
    type: String,
    enum: ['pending','approved','rejected'],
    default: 'pending'
}
});

module.exports =
mongoose.model('Payment', paymentSchema);