// controllers/menu.controller.js
const MenuItem = require('../models/menuItem.model');

exports.createMenuItem = async (req, res) => {
    const item = new MenuItem(req.body);
    await item.save();
    res.status(201).json(item);
};

exports.listMenuItems = async (req, res) => {
    // optional query ?status=available&category=Main
    const q = {};
    if (req.query.status) q.status = req.query.status;
    if (req.query.category) q.category = req.query.category;
    const items = await MenuItem.find(q).sort('name');
    res.json(items);
};

exports.getMenuItem = async (req, res) => {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
};

exports.updateMenuItem = async (req, res) => {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
};

exports.deleteMenuItem = async (req, res) => {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
};
