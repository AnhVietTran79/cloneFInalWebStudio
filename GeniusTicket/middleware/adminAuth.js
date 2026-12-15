const isLogin = async(req, res, next) => {
    try {
        if (req.isAuthenticated()) { // Use Passport's isAuthenticated method
            return next();
        }
        res.redirect('/login');
    } catch(error) {
        console.log(error.message);
    }
}

const isLogout = async(req, res, next) => {
    try {
        if (!req.isAuthenticated()) { // Use Passport's isAuthenticated method
            return next();
        }
        res.redirect('/home');
    } catch(error) {
        console.log(error.message);
    }
}

module.exports = {
    isLogin,
    isLogout
}