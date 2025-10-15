// routes/sales.route.js
const express = require('express');
const router = express.Router();
const salesCtrl = require('../controllers/sales.controller');
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

router.get('/', auth, role(['admin','employee']), salesCtrl.listSales);
router.get('/summary', auth, role(['admin','employee']), salesCtrl.salesSummary);

module.exports = router;


router.get('/report', auth, role(['admin']), salesCtrl.report);