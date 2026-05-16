const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },

    action:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    ip_address:{
        type:String
    },

    module:{
        type:String
    }

},{
    timestamps:true
});

module.exports =
mongoose.model('Audit', auditSchema);