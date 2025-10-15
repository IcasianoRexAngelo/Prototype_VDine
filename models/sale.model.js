// models/sale.model.js
const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    amount: { type: Number, required: true },
    date: { type: Date, default: () => new Date() },
    paymentMethod: { type: String, enum: ['cash', 'card', 'online'], default: 'cash' }
});

module.exports = mongoose.model('Sale', saleSchema);
