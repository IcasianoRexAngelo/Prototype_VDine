// models/menuItem.model.js
const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    category: String, // e.g., Main, Drink, Dessert
    status: { type: String, enum: ['available', 'limited', 'unavailable'], default: 'available' },
    quantity: { type: Number, default: 0 }, // optional inventory
    ingredients: [String],
    createdAt: { type: Date, default: () => new Date() }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
