const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getProfile, updateProfile } = require('../controllers/profileController');

// GET /api/profile   — get current user's profile
// PUT /api/profile   — update current user's profile
router.route('/profile').get(protect, getProfile).put(protect, updateProfile);

module.exports = router;
