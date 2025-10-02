const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');

// In a real app, you would add authentication middleware here
// const auth = require('../middleware/auth');
// router.post('/', auth, createOrder);

// @route   POST api/orders
// @desc    Create a new order
router.post('/', createOrder);

// @route   GET api/orders/my-orders
// @desc    Get orders for the logged-in user
router.get('/my-orders', getMyOrders);

module.exports = router;