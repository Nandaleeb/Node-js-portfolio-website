const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getRegister = (req, res) => {
  res.render('pages/register', { pageTitle: 'Register' });
};

exports.postRegister = async (req, res) => {
  const { username, password } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      req.flash('error_msg', 'Username already exists');
      return res.redirect('/register');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    req.flash('success_msg', 'Registration successful. Please log in.');
    res.redirect('/login');
  } catch (err) {
    req.flash('error_msg', 'Registration failed.');
    res.redirect('/register');
  }
};

exports.getLogin = (req, res) => {
  res.render('pages/login', { pageTitle: 'Login' });
};

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) {
      req.flash('error_msg', 'Invalid credentials');
      return res.redirect('/login');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash('error_msg', 'Invalid credentials');
      return res.redirect('/login');
    }
    req.session.userId = user._id;
    req.flash('success_msg', 'Logged in successfully');
    res.redirect('/');
  } catch (err) {
    req.flash('error_msg', 'Login failed.');
    res.redirect('/login');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
