// utils/report.util.js
const Sale = require('../models/sale.model');

exports.generateSalesReport = async (from, to, quota = 0) => {
    const f = from ? new Date(from) : new Date(0);
    const t = to ? new Date(to) : new Date();
    const agg = await Sale.aggregate([
        { $match: { date: { $gte: f, $lte: t } } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);
    const result = agg[0] || { total: 0, count: 0 };
    const metQuota = result.total >= quota;
    // profit calc: for simplicity assume costPercent or fixed cost; real system would store costs
    const exampleCostRate = 0.6; // assume 60% cost -> profit = 40% of sales
    const profit = result.total * (1 - exampleCostRate);
    return {
        period: { from: f, to: t },
        totalSales: result.total,
        transactions: result.count,
        quota,
        metQuota,
        profit
    };
};
