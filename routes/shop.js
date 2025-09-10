
const express = require('express');
const router = express.Router();

// Home / index
router.get('/', (req, res) => {
  req.db.all('SELECT * FROM products', (err, products) => {
    if (err) products = [];
    res.render('index', { products, user: req.session.user });
  });
});

router.get('/shop', (req, res) => {
  req.db.all('SELECT * FROM products', (err, products) => {
    if (err) products = [];
    res.render('shop', { products, user: req.session.user });
  });
});

router.get('/product/:id', (req, res) => {
  const id = req.params.id;
  req.db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
    if (err || !product) return res.status(404).send('Product not found');
    res.render('product', { product, user: req.session.user });
  });
});

// cart (stored in session)
router.post('/cart/add/:id', (req, res) => {
  const id = req.params.id;
  req.session.cart = req.session.cart || {};
  req.session.cart[id] = (req.session.cart[id] || 0) + 1;
  res.redirect('back');
});

router.get('/cart', (req, res) => {
  const cart = req.session.cart || {};
  const ids = Object.keys(cart);
  if (!ids.length) return res.render('cart', { items: [], user: req.session.user });
  const placeholders = ids.map(()=>'?').join(',');
  req.db.all(`SELECT * FROM products WHERE id IN (${placeholders})`, ids, (err, rows) => {
    const items = rows.map(r => ({ product: r, qty: cart[r.id] }));
    res.render('cart', { items, user: req.session.user });
  });
});

// wishlist (simple session-based)
router.post('/wishlist/toggle/:id', (req, res) => {
  const id = req.params.id;
  req.session.wishlist = req.session.wishlist || {};
  if (req.session.wishlist[id]) delete req.session.wishlist[id];
  else req.session.wishlist[id] = true;
  res.redirect('back');
});

router.get('/wishlist', (req, res) => {
  const wishlist = req.session.wishlist || {};
  const ids = Object.keys(wishlist);
  if (!ids.length) return res.render('wishlist', { items: [], user: req.session.user });
  const placeholders = ids.map(()=>'?').join(',');
  req.db.all(`SELECT * FROM products WHERE id IN (${placeholders})`, ids, (err, rows) => {
    res.render('wishlist', { items: rows, user: req.session.user });
  });
});

module.exports = router;
