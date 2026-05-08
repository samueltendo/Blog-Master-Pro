// Check if user is logged in
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  req.flash('error', 'Please log in to view this resource'); 
  res.redirect('/login');
}

// Check if user is an admin
function isAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user.role === 'admin') { 
    return next();
  }
  req.flash('error', 'Unauthorized! Admins only.'); 
  res.redirect('/dashboard');
}