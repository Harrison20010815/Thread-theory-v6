
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');

const DB_PATH = path.join(__dirname, 'data', 'store.db');
const db = new sqlite3.Database(DB_PATH);

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({ secret: 'optimus-secret-key', resave: false, saveUninitialized: true }));

// simple helper for password hashing (sha256) - matches seeded DB
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// load products for templates
function loadProducts(cb) {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) return cb([]);
    cb(rows);
  });
}

// routes
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

app.use('/', (req, res, next) => { req.db = db; req.hashPassword = hashPassword; next(); });
app.use('/', shopRoutes);
app.use('/admin', adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('Server listening on port', PORT);
});
