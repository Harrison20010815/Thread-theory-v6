
const express = require('express');
const router = express.Router();

// admin login page
router.get('/login', (req, res) => {
  res.render('admin_login', { error: null });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const db = req.db;
  const hash = req.hashPassword(password || '');
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
    if (err || !row) return res.render('admin_login', { error: 'Invalid credentials' });
    if (row.password_hash !== hash) return res.render('admin_login', { error: 'Invalid credentials' });
    req.session.user = { id: row.id, username: row.username, isAdmin: 1 };
    res.redirect('/admin/dashboard');
  });
});

router.get('/dashboard', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/admin/login');
  req.db.all('SELECT * FROM products', (err, products) => {
    res.render('admin_dashboard', { user: req.session.user, products });
  });
});

module.exports = router;
