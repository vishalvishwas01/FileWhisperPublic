const { signupValidation, loginValidation } = require('../Middleware/AuthValidation');
const { signup, login } = require('../Controllers/AuthController');
const passport = require('../Controllers/passport');


const Router = require('express').Router();
Router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

Router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  async (req, res) => {
    try {
      const { token, name, email } = req.user;
      res.redirect(`https://www.filewhisper.gleeze.com/oauth-success?token=${token}&name=${name}&email=${email}`);
    } catch (err) {
      console.error("OAuth callback error:", err);
      res.redirect('/login');
    }
  }
);


Router.post('/signup', signupValidation, signup);
Router.post('/login', loginValidation, login);

module.exports = Router;