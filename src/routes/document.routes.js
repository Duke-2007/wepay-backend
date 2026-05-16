const express = require('express');

const router = express.Router();

const upload =
require('../middleware/upload.middleware');

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');

const {
    uploadDocument,
    getMyDocuments,
    verifyDocument
} = require('../controllers/document.controller');


// UPLOAD DOCUMENT
router.post(
    '/',
    authMiddleware,
    upload.single('file'),
    uploadDocument
);


// GET MY DOCUMENTS
router.get(
    '/my',
    authMiddleware,
    getMyDocuments
);


// VERIFY DOCUMENT (ADMIN)
router.put(
    '/:id/verify',
    authMiddleware,
    roleMiddleware(
        'super_admin',
        'loan_officer'
    ),
    verifyDocument
);

module.exports = router;