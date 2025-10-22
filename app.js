// app.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const flash = require('connect-flash');

const pool = require('./config/db');

const adminAuthRoutes = require('./routes/adminAuthRoutes');

const app = express();

// EJS + static
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Session store
const sessionStore = new MySQLStore({}, pool);

// Sessions + flash
app.use(session({
  key: 'em_sessid',
  secret: process.env.SESSION_SECRET || 'dev_secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 8 } // 8 hours
}));
app.use(flash());

// Make flash & user available in views
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.get('/', (req, res) => res.redirect('/admin/login'));
app.use('/admin', adminAuthRoutes);

// 404
app.use((req, res) => res.status(404).send('Not found'));

// Start
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Event Management running at http://localhost:${port}`);
});
