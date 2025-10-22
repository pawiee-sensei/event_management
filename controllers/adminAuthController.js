// controllers/adminAuthController.js
const bcrypt = require('bcrypt');
const { findByEmail } = require('../models/userModel');

function showLogin(req, res) {
  res.render('admin/login', { title: 'Admin Login' });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await findByEmail(email);
  if (!user || user.status !== 'active') {
    req.flash('error', 'Invalid credentials.');
    return res.redirect('/admin/login');
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok || user.role !== 'admin') {
    req.flash('error', 'Invalid credentials.');
    return res.redirect('/admin/login');
  }

  // store minimal session info
  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };

  req.flash('success', 'Welcome back!');
  res.redirect('/admin/dashboard');
}

function logout(req, res) {
  req.session.destroy(() => res.redirect('/admin/login'));
}

function dashboard(req, res) {
  // We'll add stats later
  res.render('admin/dashboard', { title: 'Admin Dashboard' });
}

module.exports = { showLogin, login, logout, dashboard };
