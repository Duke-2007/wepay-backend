const Document = require('../models/Document.model');

const uploadToCloudinary = require('../services/storage.service');

const uploadDocument = async(req,res)=>{

    try{

        const file = req.file;

        const { type, applicationId } = req.body;

        if(!file){

            return res.status(400).json({
                success:false,
                message:'No file uploaded'
            });

        }

        const result =
        await uploadToCloudinary(file);

        const document =
        await Document.create({

            user:req.user.id,
            application:applicationId,
            type,
            file_url:result.secure_url,
            public_id:result.public_id

        });

        return res.status(201).json({

            success:true,
            message:'Document uploaded successfully',
            document

        });

    }
    catch(error){

        return res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// GET USER DOCUMENTS
const getMyDocuments = async(req,res)=>{

    const docs =
    await Document.find({
        user:req.user.id
    });

    return res.status(200).json({
        success:true,
        documents:docs
    });

};


// VERIFY DOCUMENT (ADMIN)
const verifyDocument = async(req,res)=>{

    const {id} = req.params;

    const {status} = req.body;

    const doc =
    await Document.findByIdAndUpdate(
        id,
        {status},
        {new:true}
    );

    return res.status(200).json({
        success:true,
        message:`Document ${status}`,
        doc
    });

};

module.exports = {
    uploadDocument,
    getMyDocuments,
    verifyDocument
};