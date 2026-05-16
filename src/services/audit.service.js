const Audit =
require('../models/Audit.model');

const createAuditLog = async({

    user,
    action,
    description,
    ip_address,
    module

}) => {

    try{

        await Audit.create({

            user,
            action,
            description,
            ip_address,
            module

        });

    }
    catch(error){

        console.log(
            'Audit log failed:',
            error.message
        );

    }

};

module.exports = createAuditLog;