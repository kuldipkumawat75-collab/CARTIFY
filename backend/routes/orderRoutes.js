
const express = require("express");
const router = express.Router();

const { protect } = require('../middleware/authMiddleware.js');
const { admin } = require('../middleware/adminMiddleware.js');

const {
    addOrderItems,
    getMyOrders,
    getOrders,
    updateOrderStatus
} = require('../controllers/orderController.js');

// Create order and get all orders (Admin)
router.route('/')
    .post(protect, addOrderItems)
    .get(protect, admin, getOrders);

// Get logged-in user's orders
router.get('/myorders', protect, getMyOrders);

// Update order status (Admin)
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;
