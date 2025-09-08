const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const jwt = require('jsonwebtoken');
const UserModel = require('../Models/User');

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
  const email = profile.emails[0].value;
  let user = await UserModel.findOne({ email });

  if (!user) {
    user = new UserModel({
      name: profile.displayName,
      email,
      password: '', // optional or placeholder
    });
    await user.save();
  }

  const token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
  return done(null, { token, name: user.name, email: user.email });
}));

module.exports = passport;