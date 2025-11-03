const User = require('../models/user');

// Create user
exports.createUser = async (req, res) => {
  try {
    const { username, password, email, fullName, avatarUrl, role } = req.body;
    const user = new User({ username, password, email, fullName, avatarUrl, role });
    await user.save();
    const u = user.toObject();
    delete u.password;
    res.status(201).json(u);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Username or email must be unique' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all (with optional q query to search username or fullName contains)
exports.getUsers = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = { isDelete: { $ne: true } };
    if (q) {
      filter.$or = [
        { username: { $regex: q, $options: 'i' } },
        { fullName: { $regex: q, $options: 'i' } }
      ];
    }
    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get by id
exports.getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findOne({ _id: id, isDelete: { $ne: true } }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get by username
exports.getUserByUsername = async (req, res) => {
  try {
    const username = req.params.username;
    const user = await User.findOne({ username, isDelete: { $ne: true } }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    if (updates.password) {
      const user = await User.findOne({ _id: id, isDelete: { $ne: true } });
      if (!user) return res.status(404).json({ message: 'User not found' });
      Object.assign(user, updates);
      await user.save();
      const u = user.toObject(); delete u.password;
      return res.json(u);
    }
    const user = await User.findOneAndUpdate(
      { _id: id, isDelete: { $ne: true } },
      { $set: updates },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Username or email must be unique' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Soft delete user
exports.softDeleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findOneAndUpdate(
      { _id: id, isDelete: { $ne: true } },
      { $set: { isDelete: true } },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found or already deleted' });
    res.json({ message: 'User soft-deleted', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Activate user by email + username -> set status=true
exports.activateUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) return res.status(400).json({ message: 'email and username are required' });
    const user = await User.findOneAndUpdate(
      { email, username, isDelete: { $ne: true } },
      { $set: { status: true } },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'No matching user found' });
    res.json({ message: 'User activated', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
