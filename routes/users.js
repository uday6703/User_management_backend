const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get all users
// TODO: Add pagination if user list grows large
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    // Debug: log the number of users returned
    console.log(`[GET /api/users] Returned ${users.length} users`);
    res.json(users);
  } catch (err) {
    // TODO: Add better error logging
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user by ID
// Note: Returns 404 if user not found, 400 if invalid ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      // Not found
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    // Invalid ObjectId format
    res.status(400).json({ error: 'Invalid user ID' });
  }
});

// Create user
// TODO: Add duplicate email check
router.post('/', async (req, res) => {
  try {
    // Debug: log incoming user data
    console.log('[POST /api/users] Creating user:', req.body.email);
    const user = new User(req.body);
    await user.validate();
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    // TODO: Handle specific validation errors
    res.status(400).json({ error: err.message });
  }
});

// Update user
// TODO: Prevent email change to an existing user's email
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!user) {
      // Not found
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete user
// Note: This will permanently remove the user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      // Not found
      return res.status(404).json({ error: 'User not found' });
    }
    // Debug: log deleted user ID
    console.log(`[DELETE /api/users/${req.params.id}] User deleted`);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(400).json({ error: 'Invalid user ID' });
  }
});

module.exports = router;
