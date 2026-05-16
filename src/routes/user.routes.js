const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');

router.get(
    '/profile',
    authMiddleware,
    (req,res)=>{

        return res.status(200).json({

            success:true,
            message:'Protected route',

            user:req.user

        });

    }
);

module.exports = router;