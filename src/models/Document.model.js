const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    application:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Application'
    },

    type:{
        type:String,
        enum:[
            'national_id',
            'bank_statement',
            'collateral',
            'profile',
            'other'
        ],
        required:true
    },

    file_url:{
        type:String,
        required:true
    },

    public_id:{
        type:String
    },

    status:{
        type:String,
        enum:['pending','verified','rejected'],
        default:'pending'
    }

},{
    timestamps:true
});

module.exports =
mongoose.model('Document', documentSchema);