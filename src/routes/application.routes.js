const express = require('express');

const router = express.Router();

const {

    createApplication,
    getMyApplications,
    getAllApplications,
    updateApplicationStatus

} = require(
    '../controllers/application.controller'
);

const authMiddleware =
require('../middleware/auth.middleware');

const roleMiddleware =
require('../middleware/role.middleware');


// CUSTOMER CREATE
router.post(
    '/',
    authMiddleware,
    roleMiddleware('customer'),
    createApplication
);


// CUSTOMER GET OWN
router.get(
    '/my',
    authMiddleware,
    roleMiddleware('customer'),
    getMyApplications
);


// ADMIN GET ALL
router.get(
    '/',
    authMiddleware,
    roleMiddleware(
        'super_admin',
        'loan_officer',
        'finance_manager'
    ),
    getAllApplications
);


// ADMIN UPDATE STATUS
router.put(
    '/:id/status',
    authMiddleware,
    roleMiddleware(
        'loan_officer',
        'finance_manager',
        'super_admin'
    ),
    updateApplicationStatus
);

module.exports = router;