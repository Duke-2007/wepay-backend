const mongoose = require('mongoose');

const applicationSchema =
new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
bank_account_name:{
    type:String,
    required:true
},

bank_account_number:{
    type:String,
    required:true
},

bank_name:{
    type:String,
    required:true
},

    debt_amount:{
        type:Number,
        required:true
    },

    monthly_income:{
        type:Number,
        required:true
    },

    employment_status:{
        type:String,
        enum:[
            'employed',
            'self-employed',
            'unemployed'
        ],
        required:true
    },

    collateral_type:{
        type:String
    },

    collateral_value:{
        type:Number
    },

    status:{
        type:String,
        enum:[
            'pending',
            'under_review',
            'approved',
            'rejected'
        ],
        default:'pending'
    },

    repayment_period:{
        type:Number
    },

    interest_rate:{
        type:Number
    },

    monthly_installment:{
        type:Number
    }

},{
    timestamps:true
});

module.exports =
mongoose.model(
    'Application',
    applicationSchema
);