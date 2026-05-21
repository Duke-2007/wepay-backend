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


// CUSTOMER CREATE APPLICATION
router.post(
    '/',
    authMiddleware,
    createApplication
);


// CUSTOMER GET OWN APPLICATIONS
router.get(
    '/my',
    authMiddleware,
    getMyApplications
);


// ADMIN GET ALL APPLICATIONS
router.get(
    '/',
    authMiddleware,
    roleMiddleware(
        'admin'
    ),
    getAllApplications
);


// ADMIN UPDATE STATUS
router.put(
    '/:id/status',
    authMiddleware,
    roleMiddleware(
        'admin'
    ),
    updateApplicationStatus
);

module.exports = router;