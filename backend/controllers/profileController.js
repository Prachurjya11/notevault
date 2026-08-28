const User = require('../models/User');

// @desc    Get logged-in user's profile
// @route   GET /api/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    // req.user is already attached by authMiddleware (no password)
    res.json({ user: req.user });
  } catch (error) {
    console.error('getProfile error:', error);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// @desc    Update logged-in user's profile
// @route   PUT /api/profile
// @access  Private
const updateProfile = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update name if provided
    if (name && name.trim() !== '') {
      user.name = name.trim();
    }

    // Update email if provided and different
    if (email && email.trim() !== '') {
      const normalizedEmail = email.toLowerCase().trim();

      if (normalizedEmail !== user.email) {
        // Check the new email isn't already taken
        const emailExists = await User.findOne({ email: normalizedEmail });
        if (emailExists) {
          return res.status(409).json({ message: 'This email is already in use by another account' });
        }
        user.email = normalizedEmail;
      }
    }

    // Update password if provided
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      }
      // The pre-save hook will hash the new password automatically
      user.password = password;
    }

    const updatedUser = await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt,
      },
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('updateProfile error:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

module.exports = { getProfile, updateProfile };
