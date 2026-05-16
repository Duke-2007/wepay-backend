const cloudinary = require('../config/cloudinary');

const uploadToCloudinary = async(file) => {

    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(
            {
                folder:'wepay-documents'
            },
            (error, result) => {

                if(error){
                    return reject(error);
                }

                resolve(result);

            }
        ).end(file.buffer);

    });

};

module.exports = uploadToCloudinary;