// routes/users.route.js
const express = require('express');
const router = express.Router();
const usersCtrl = require('../controllers/user.controller');
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

// Admin manages accounts
router.post('/', auth, role(['admin']), usersCtrl.createUserByAdmin);
router.get('/', auth, role(['admin']), usersCtrl.listUsers);
router.get('/:id', auth, role(['admin', 'employee']), usersCtrl.getUser);
router.put('/:id', auth, role(['admin']), usersCtrl.updateUser);
router.delete('/:id', auth, role(['admin']), usersCtrl.deleteUser);

module.exports = router;
