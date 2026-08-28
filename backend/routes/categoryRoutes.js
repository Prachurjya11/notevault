const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

// All category routes are protected
router.use(protect);

// GET /api/categories     — list user's categories
// POST /api/categories    — create a category
router.route('/').get(getCategories).post(createCategory);

// PUT /api/categories/:id    — update a category
// DELETE /api/categories/:id — delete a category
router.route('/:id').put(updateCategory).delete(deleteCategory);

module.exports = router;
