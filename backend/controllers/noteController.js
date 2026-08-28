const mongoose = require('mongoose');
const Note = require('../models/Note');

// @desc    Get all notes for logged-in user
// @route   GET /api/notes
// @access  Private
// Query params: search, category, pinned
const getNotes = async (req, res) => {
  try {
    const { search, category, pinned } = req.query;

    // Base filter — always scope to the logged-in user
    const filter = { userId: req.user._id };

    // Category filter
    if (category && category.trim() !== '') {
      filter.category = category.trim();
    }

    // Pinned filter  (accept "true" / "false" strings from query string)
    if (pinned !== undefined && pinned !== '') {
      filter.pinned = pinned === 'true';
    }

    let notes;

    if (search && search.trim() !== '') {
      // Use MongoDB text index for search
      notes = await Note.find(
        { ...filter, $text: { $search: search.trim() } },
        { score: { $meta: 'textScore' } }
      ).sort({ score: { $meta: 'textScore' }, pinned: -1, updatedAt: -1 });
    } else {
      // Default sort: pinned first, then most recently updated
      notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
    }

    res.json({ notes });
  } catch (error) {
    console.error('getNotes error:', error);
    res.status(500).json({ message: 'Server error fetching notes' });
  }
};

// @desc    Get a single note by ID
// @route   GET /api/notes/:id
// @access  Private
const getNoteById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }

  try {
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Ensure the note belongs to the logged-in user
    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this note' });
    }

    res.json({ note });
  } catch (error) {
    console.error('getNoteById error:', error);
    res.status(500).json({ message: 'Server error fetching note' });
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  const { title, content, category, tags, pinned } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  try {
    const note = await Note.create({
      title: title.trim(),
      content: content.trim(),
      category: category ? category.trim() : '',
      tags: Array.isArray(tags) ? tags.map((t) => t.trim()).filter(Boolean) : [],
      pinned: pinned === true,
      userId: req.user._id,
    });

    res.status(201).json({ message: 'Note created successfully', note });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('createNote error:', error);
    res.status(500).json({ message: 'Server error creating note' });
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }

  try {
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this note' });
    }

    const { title, content, category, tags, pinned } = req.body;

    // Only update fields that were provided
    if (title !== undefined) note.title = title.trim();
    if (content !== undefined) note.content = content.trim();
    if (category !== undefined) note.category = category.trim();
    if (tags !== undefined) {
      note.tags = Array.isArray(tags) ? tags.map((t) => t.trim()).filter(Boolean) : [];
    }
    if (pinned !== undefined) note.pinned = pinned;

    const updatedNote = await note.save();

    res.json({ message: 'Note updated successfully', note: updatedNote });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('updateNote error:', error);
    res.status(500).json({ message: 'Server error updating note' });
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }

  try {
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    await note.deleteOne();

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('deleteNote error:', error);
    res.status(500).json({ message: 'Server error deleting note' });
  }
};

// @desc    Toggle pin/unpin a note
// @route   PUT /api/notes/:id/pin
// @access  Private
const togglePin = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid note ID' });
  }

  try {
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to pin/unpin this note' });
    }

    note.pinned = !note.pinned;
    const updatedNote = await note.save();

    res.json({
      message: `Note ${updatedNote.pinned ? 'pinned' : 'unpinned'} successfully`,
      note: updatedNote,
    });
  } catch (error) {
    console.error('togglePin error:', error);
    res.status(500).json({ message: 'Server error toggling pin' });
  }
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  togglePin,
};
