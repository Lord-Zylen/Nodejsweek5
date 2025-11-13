// controllers/userController.js
const User = require('../models/userSchema');

// Add a new user
const addUser = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: 'Name, email, and phone are required.' });
    }

    const user = new User({ name, email, phone });
    await user.save();

    res.status(201).json({ message: 'User added successfully!', data: user });
  } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve users', error: error.message});
  }
};

module.exports = { addUser, getUsers };
