// routes/auth.route.js
const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');

router.post('/register', authCtrl.register); // Admin-only registration can be enforced at users.route
router.post('/login', authCtrl.login);

module.exports = router;
