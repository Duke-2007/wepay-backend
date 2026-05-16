const { body } =
require('express-validator');

const registerValidation = [

    body('fullname')
    .notEmpty()
    .withMessage('Fullname is required'),

    body('email')
    .isEmail()
    .withMessage('Valid email required'),

    body('phone')
    .notEmpty()
    .withMessage('Phone is required'),

    body('password')
    .isLength({ min: 6 })
    .withMessage(
        'Password must be at least 6 characters'
    )

];

const loginValidation = [

    body('email')
    .isEmail()
    .withMessage('Valid email required'),

    body('password')
    .notEmpty()
    .withMessage('Password required')

];

module.exports = {

    registerValidation,

    loginValidation

};