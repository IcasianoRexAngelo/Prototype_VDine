// seed/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/user.model');
const MenuItem = require('../models/menuItem.model');

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI);
    await User.deleteMany({});
    await MenuItem.deleteMany({});

    const admin = new User({ name: 'Admin', email: 'admin@vdine.com', password: 'admin123', role: 'admin' });
    await admin.save();
    const emp = new User({ name: 'Staff', email: 'staff@vdine.com', password: 'staff123', role: 'employee' });
    await emp.save();

    const items = [
        { name: 'Grilled Chicken Leg', description: 'Solo Rice', price: 135.00, category: 'Main', status: 'available', quantity: 10, ingredients: ['bun', 'beef', 'cheese'] },
        { name: 'Iced Tea', description: 'Refreshing drink', price: 35, category: 'Drink', status: 'available', quantity: 50, ingredients: ['tea', 'ice', 'sugar'] },
        { name: 'Pasta Carbonara', price: 180, category: 'Main', status: 'limited', quantity: 2, ingredients: ['pasta', 'egg', 'bacon'] }
    ];
    await MenuItem.insertMany(items);
    console.log('Seed done');
    process.exit(0);
}
seed().catch(err => { console.error(err); process.exit(1); });
