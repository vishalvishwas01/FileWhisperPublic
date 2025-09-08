const { signupValidation, loginValidation } = require('../Middleware/AuthValidation');
const { signup, login } = require('../Controllers/AuthController');

const Router = require('express').Router();

Router.post('/signup', signupValidation, signup);
Router.post('/login', loginValidation, login);

module.exports = Router;