const User = require('../models/userModel');

module.exports = {
    isLogin: (req, res, next) => {
        if (req.session.user_id) {
            next();
        } else {
            res.redirect('/login');
        }
    },
    isLogout: (req, res, next) => {
        if (!req.session.user_id) {
            next();
        } else {
            res.redirect('/home');
        }
    },
    isActive: async(req, res, next) => {
        if (!req.session.user_id) {
            return res.redirect('/login');
        }

        try {
            const user = await User.findById(req.session.user_id); // Corrected method name

            if (user && user.is_active) {
                next();
            } else {
                return res.redirect('/profile'); // Redirect to profile if not active
            }
        } catch (error) {
            console.error('Error in isActive middleware:', error.message);
            res.status(500).send('An error occurred while checking account status.');
        }
    },
};
