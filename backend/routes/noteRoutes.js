const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  togglePin,
} = require('../controllers/noteController');

// All note routes are protected
router.use(protect);

// GET /api/notes          — list notes (supports ?search=&category=&pinned=)
// POST /api/notes         — create a note
router.route('/').get(getNotes).post(createNote);

// PUT /api/notes/:id/pin  — toggle pin (must come before /:id to avoid conflict)
router.put('/:id/pin', togglePin);

// GET /api/notes/:id      — get single note
// PUT /api/notes/:id      — update note
// DELETE /api/notes/:id   — delete note
router.route('/:id').get(getNoteById).put(updateNote).delete(deleteNote);

module.exports = router;
