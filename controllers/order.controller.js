// controllers/order.controller.js
const Order = require('../models/order.model');
const MenuItem = require('../models/menuItem.model');
const Sale = require('../models/sale.model');

exports.placeOrder = async (req, res) => {
    /*
      Expected body:
      {
        customerId: "<userId or null>",
        items: [{ menuItem: "<id>", quantity: 2, inclusions: ["no onion"] }],
        preference: "dine-in",
        paymentStatus: "pending"
      }
    */
    try {
        const { customerId, items, preference, paymentStatus } = req.body;
        // Build order items with price snapshots
        const itemsWithPrice = [];
        let total = 0;
        for (const it of items) {
            const menu = await MenuItem.findById(it.menuItem);
            if (!menu) return res.status(400).json({ message: `Menu item ${it.menuItem} not found` });
            // If menu.status === 'unavailable' -> reject
            if (menu.status === 'unavailable') return res.status(400).json({ message: `${menu.name} is unavailable` });
            const price = Number(menu.price || 0);
            const q = Number(it.quantity || 1);
            total += price * q;
            itemsWithPrice.push({
                menuItem: menu._id,
                name: menu.name,
                quantity: q,
                price,
                inclusions: it.inclusions || []
            });
            // Optionally decrement inventory quantity if you use quantity
            if (typeof menu.quantity === 'number' && menu.quantity >= q) {
                menu.quantity = menu.quantity - q;
                if (menu.quantity === 0) menu.status = 'unavailable';
                await menu.save();
            }
        }
        const order = new Order({
            customer: customerId || null,
            items: itemsWithPrice,
            total,
            preference,
            paymentStatus,
            status: paymentStatus === 'paid' ? 'completed' : 'placed'
        });
        await order.save();
        // create sale record if paid
        if (paymentStatus === 'paid') {
            const sale = new Sale({ order: order._id, amount: total, paymentMethod: req.body.paymentMethod || 'cash' });
            await sale.save();
        }
        res.status(201).json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getOrder = async (req, res) => {
    const order = await Order.findById(req.params.id).populate('items.menuItem').populate('customer', '-password');
    if (!order) return res.status(404).json({ message: 'Not found' });
    res.json(order);
};

exports.listOrders = async (req, res) => {
    // allow filter by status, date range, customer
    const q = {};
    if (req.query.status) q.status = req.query.status;
    if (req.query.customer) q.customer = req.query.customer;
    const orders = await Order.find(q).sort('-createdAt').limit(200).populate('customer', '-password');
    res.json(orders);
};

exports.updateOrderStatus = async (req, res) => {
    const { status, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Not found' });
    if (status) order.status = status;
    if (paymentStatus && paymentStatus !== order.paymentStatus) {
        order.paymentStatus = paymentStatus;
        if (paymentStatus === 'paid') {
            // create sale
            const Sale = require('../models/sale.model');
            await new Sale({ order: order._id, amount: order.total }).save();
        }
    }
    await order.save();
    res.json(order);
};
