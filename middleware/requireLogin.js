// Middleware to require login
module.exports = function requireLogin(req, res, next) {
  if (!req.session.userId) {
    req.flash('error_msg', 'You must be logged in to access this page.');
    return res.redirect('/login');
  }
  next();
};
