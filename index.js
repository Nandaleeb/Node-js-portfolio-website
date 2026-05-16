const path = require('path');
const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');

const session = require('express-session');
const flash = require('connect-flash');

const homeRoutes = require('./routes/home-routes');
const menuRoutes = require('./routes/menu-routes');
const reservationRoutes = require('./routes/reservation-routes');
const cartRoutes = require('./routes/cart-routes');

const authRoutes = require('./routes/auth-routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not set. Add your MongoDB Atlas connection string to .env.');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB Atlas');
}

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.locals.siteName = 'The Dawat Place';

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'defaultSecret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}));

// Flash middleware
app.use(flash());

// Make flash messages available in all views
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  next();
});

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

// Make userId and cart available in all views
app.use((req, res, next) => {
  res.locals.userId = req.session.userId || null;
  res.locals.cart = req.session.cart || [];
  next();
});

// Routes
app.use('/', authRoutes);
app.use('/', homeRoutes);
app.use('/', menuRoutes);
app.use('/', reservationRoutes);
app.use('/', cartRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('pages/not-found', {
    pageTitle: 'Page Not Found'
  });
});

// Start server
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server:', error.message);
    process.exit(1);
  }
}

startServer();
