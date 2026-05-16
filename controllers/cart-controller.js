// controllers/cart-controller.js

exports.addToCart = (req, res) => {
  const { itemId, name, price, quantity } = req.body;
  if (!req.session.cart) req.session.cart = [];
  const existing = req.session.cart.find(item => item.itemId === itemId);
  if (existing) {
    existing.quantity += Number(quantity);
  } else {
    req.session.cart.push({ itemId, name, price, quantity: Number(quantity) });
  }
  req.flash('success_msg', 'Item added to cart!');
  res.redirect('/cart');
};

exports.updateCartItem = (req, res) => {
  const { itemId, quantity } = req.body;
  if (!req.session.cart) req.session.cart = [];
  const item = req.session.cart.find(item => item.itemId === itemId);
  if (item) {
    item.quantity = Number(quantity);
    req.flash('success_msg', 'Cart updated!');
  }
  res.redirect('/cart');
};

exports.deleteCartItem = (req, res) => {
  const { itemId } = req.body;
  if (!req.session.cart) req.session.cart = [];
  req.session.cart = req.session.cart.filter(item => item.itemId !== itemId);
  req.flash('success_msg', 'Item removed from cart!');
  res.redirect('/cart');
};

exports.viewCart = (req, res) => {
  res.render('pages/cart', {
    pageTitle: 'Your Cart',
    cart: req.session.cart || []
  });
};
