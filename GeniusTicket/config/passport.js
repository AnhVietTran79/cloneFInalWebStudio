// config/passport.js
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const config = require('./config');
const session = require('express-session');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function downloadImage(url, filepath) {
  const response = await axios({
    url,
    responseType: 'stream',
  });

  return new Promise((resolve, reject) => {
    response.data.pipe(fs.createWriteStream(filepath))
      .on('error', reject)
      .once('close', () => resolve(filepath));
  });
}

// Google Strategy for OAuth Authentication
passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
    scope: ['profile', 'email']
  },
  async (token, tokenSecret, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      if (!user) {
        // Generate a unique filename for the image
        const imageFilename = `${profile.id}.jpg`;
        const imagePath = path.join(__dirname, '../public/userImages', imageFilename);

        // Download and save the image
        await downloadImage(profile.photos[0].value, imagePath);

        user = new User({
          name: profile.displayName,
          image: imageFilename,
          email: profile.emails[0].value,
          googleId: profile.id
        });
        await user.save();
      }
      return done(null, user);
    } catch (err) {
      return done(err);
    }
}));

// Serialize the user ID to save in the session
passport.serializeUser((user, done) => {
  console.log('Serializing user:', user._id.toString());
  done(null, user._id.toString());
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;