const express = require('express');
const router = express.Router();
const {
    getCartForUser,
    addProductToCart
} = require('../controllers/cartController');

router.get('/', getCartForUser);
router.post('/', addProductToCart);

module.exports = router;