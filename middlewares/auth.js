// middlewares/auth.js
function ensureAuthenticated(req, res, next) {
  if (!req.session.user) return res.redirect('/admin/login');
  next();
}

function isAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    req.flash('error', 'Access denied.');
    return res.redirect('/admin/login');
  }
  next();
}

module.exports = { ensureAuthenticated, isAdmin };
