const Audit = require('../models/Audit.model');

const getAuditLogs = async (req, res) => {

    try {

        const logs = await Audit.find()
            .populate('user', 'fullname email')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            logs
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getAuditLogs
};