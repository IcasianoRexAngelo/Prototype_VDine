// controllers/sales.controller.js
const Sale = require('../models/sale.model');
const Order = require('../models/order.model');

exports.listSales = async (req, res) => {
    // filter by date range ?from=2025-01-01&to=2025-01-31
    const q = {};
    if (req.query.from || req.query.to) q.date = {};
    if (req.query.from) q.date.$gte = new Date(req.query.from);
    if (req.query.to) q.date.$lte = new Date(req.query.to);
    const sales = await Sale.find(q).sort('-date').populate('order');
    res.json(sales);
};

exports.salesSummary = async (req, res) => {
    // returns total sales, count, average
    const from = req.query.from ? new Date(req.query.from) : new Date(0);
    const to = req.query.to ? new Date(req.query.to) : new Date();
    const results = await Sale.aggregate([
        { $match: { date: { $gte: from, $lte: to } } },
        { $group: { _id: null, totalAmount: { $sum: '$amount' }, count: { $sum: 1 }, avg: { $avg: '$amount' } } }
    ]);
    const summary = results[0] || { totalAmount: 0, count: 0, avg: 0 };
    res.json(summary);
};

const reportUtil = require('../utils/report.util');

exports.report = async (req, res) => {
    const { from, to, quota } = req.query;
    const report = await reportUtil.generateSalesReport(from, to, Number(quota) || 0);
    res.json(report);
};

