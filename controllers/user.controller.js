// controllers/users.controller.js
const User = require('../models/user.model');

exports.createUserByAdmin = async (req, res) => {
    // Admin creates employee/customer
    try {
        const { name, email, password, role } = req.body;
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email exists' });
        const user = new User({ name, email, password, role });
        await user.save();
        res.status(201).json({ message: 'User created', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.listUsers = async (req, res) => {
    const users = await User.find().select('-password').sort('-createdAt');
    res.json(users);
};

exports.getUser = async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
};

exports.updateUser = async (req, res) => {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    res.json(user);
};

exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
};
