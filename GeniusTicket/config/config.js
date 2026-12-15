require('dotenv').config();
// All secrets come from environment variables (see .env.example).
const sessionSecret = process.env.SESSION_SECRET;

const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;

module.exports = {
    sessionSecret,
    emailUser,
    emailPass,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    RECAPTCHA_SECRET_KEY
};
