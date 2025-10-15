// models/order.model.js
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    name: String,
    quantity: { type: Number, default: 1 },
    price: Number,
    inclusions: [String] // e.g., ["no onion", "extra cheese"]
});

const orderSchema = new mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional if guest
    items: [orderItemSchema],
    total: { type: Number, required: true },
    preference: { type: String, enum: ['dine-in', 'pickup'], default: 'dine-in' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'cancelled'], default: 'pending' },
    status: { type: String, enum: ['placed', 'preparing', 'ready', 'served', 'completed', 'cancelled'], default: 'placed' },
    createdAt: { type: Date, default: () => new Date() }
});

module.exports = mongoose.model('Order', orderSchema);
