// routes/menu.route.js
const express = require('express');
const router = express.Router();
const menuCtrl = require('../controllers/menu.controller');
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

// Public: view menu
router.get('/', menuCtrl.listMenuItems);
router.get('/:id', menuCtrl.getMenuItem);

// Admin/Employee manage menu
router.post('/', auth, role(['admin', 'employee']), menuCtrl.createMenuItem);
router.put('/:id', auth, role(['admin', 'employee']), menuCtrl.updateMenuItem);
router.delete('/:id', auth, role(['admin']), menuCtrl.deleteMenuItem);

module.exports = router;
