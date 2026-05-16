const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    fullname:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    phone:{
        type:String
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:[
            'customer',
            'super_admin',
            'finance_manager',
            'loan_officer',
            'support_staff'
        ],
        default:'customer'
    },

    national_id:{
        type:String
    },

    address:{
        type:String
    }

},{
    timestamps:true
});

module.exports =
mongoose.model('User', userSchema);