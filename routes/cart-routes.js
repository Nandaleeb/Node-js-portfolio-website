// routes/cart-routes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart-controller');

router.get('/cart', cartController.viewCart);
router.post('/cart/add', cartController.addToCart);
router.post('/cart/update', cartController.updateCartItem);
router.post('/cart/delete', cartController.deleteCartItem);

module.exports = router;
