const Role = require('../models/role');

exports.createRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const role = new Role({ name, description });
    await role.save();
    res.status(201).json(role);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Role name must be unique' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDelete: { $ne: true } }).sort({ createdAt: -1 });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getRoleById = async (req, res) => {
  try {
    const id = req.params.id;
    const role = await Role.findOne({ _id: id, isDelete: { $ne: true } });
    if (!role) return res.status(404).json({ message: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;
    const role = await Role.findOneAndUpdate(
      { _id: id, isDelete: { $ne: true } },
      { $set: { name, description } },
      { new: true }
    );
    if (!role) return res.status(404).json({ message: 'Role not found' });
    res.json(role);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Role name must be unique' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.softDeleteRole = async (req, res) => {
  try {
    const id = req.params.id;
    const role = await Role.findOneAndUpdate(
      { _id: id, isDelete: { $ne: true } },
      { $set: { isDelete: true } },
      { new: true }
    );
    if (!role) return res.status(404).json({ message: 'Role not found or already deleted' });
    res.json({ message: 'Role soft-deleted', role });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
