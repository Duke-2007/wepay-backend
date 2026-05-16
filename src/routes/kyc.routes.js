const express = require('express');

const router = express.Router();

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

const upload =
require('../middleware/upload.middleware');

const {
    uploadKyc,
    getMyKyc,
    reviewKyc
} = require('../controllers/kyc.controller');


// USER UPLOAD
router.post(
    '/upload',

    authMiddleware,

    upload.fields([
        { name: 'national_id_front' },
        { name: 'national_id_back' },
        { name: 'selfie_photo' },
        { name: 'bank_statement' }
    ]),

    uploadKyc
);


// USER VIEW
router.get(
    '/my-kyc',
    authMiddleware,
    getMyKyc
);


// ADMIN REVIEW
router.put(
    '/review/:id',

    authMiddleware,

    roleMiddleware(
        'super_admin',
        'loan_officer'
    ),

    reviewKyc
);

module.exports = router;