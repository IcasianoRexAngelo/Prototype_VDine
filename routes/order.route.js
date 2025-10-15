// routes/order.route.js
const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/order.controller');
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

// Place order (public or authenticated)
router.post('/', orderCtrl.placeOrder);

// List & manage orders
router.get('/', auth, role(['admin', 'employee']), orderCtrl.listOrders);
router.get('/:id', auth, role(['admin', 'employee', 'customer']), orderCtrl.getOrder);
router.put('/:id/status', auth, role(['admin', 'employee']), orderCtrl.updateOrderStatus);

module.exports = router;
