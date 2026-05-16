const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

router.get(
    '/dashboard',

    authMiddleware,

    roleMiddleware(
        'super_admin',
        'finance_manager'
    ),

    (req,res)=>{

        return res.status(200).json({
            success:true,
            message:'Welcome Admin Dashboard'
        });

    }
);

module.exports = router;