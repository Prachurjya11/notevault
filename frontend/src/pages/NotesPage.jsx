import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, BookOpen, AlertCircle, X, SlidersHorizontal } from 'lucide-react';
import { getNotes, getCategories, deleteNote, togglePin } from '../services/api';
import { useToast } from '../components/Toast';
import ConfirmDialog from '../components/ConfirmDialog';
import NoteCard from '../components/NoteCard';

const NotesPage = () => {
  const toast = useToast();

  const [notes, setNotes]           = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [deleteTarget, setDelete]   = useState(null); // note._id to confirm

  // Filters
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('');
  const [pinnedFilter, setPinned]   = useState('');

  useEffect(() => { document.title = 'Note Vault — My Notes'; }, []);

  useEffect(() => {
    getCategories()
      .then(r => setCategories(r.data.categories))
      .catch(() => {});
  }, []);

  const fetchNotes = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category)      params.category = category;
      if (pinnedFilter)  params.pinned = pinnedFilter;
      const r = await getNotes(params);
      setNotes(r.data.notes);
    } catch {
      setError('Failed to load notes. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [search, category, pinnedFilter]);

  useEffect(() => {
    const t = setTimeout(fetchNotes, 350);
    return () => clearTimeout(t);
  }, [fetchNotes]);

  const handleTogglePin = async (id) => {
    try {
      const r = await togglePin(id);
      setNotes(prev => prev.map(n => n._id === id ? r.data.note : n));
      toast(r.data.note.pinned ? 'Note pinned' : 'Note unpinned', 'success');
    } catch {
      toast('Failed to update pin status', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteNote(deleteTarget);
      setNotes(prev => prev.filter(n => n._id !== deleteTarget));
      toast('Note deleted', 'success');
    } catch {
      toast('Failed to delete note', 'error');
    } finally {
      setDelete(null);
    }
  };

  const hasFilters = search || category || pinnedFilter;
  const clearFilters = () => { setSearch(''); setCategory(''); setPinned(''); };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Notes</h1>
          <p className="page-subtitle">Capture and organize your thoughts.</p>
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          <Plus size={15} /> New Note
        </Link>
      </div>

      {/* Search + Filters */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--r-xl)', padding: 'var(--sp-4) var(--sp-5)',
        marginBottom: 'var(--sp-6)', boxShadow: 'var(--shadow-xs)',
      }}>
        <div style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search */}
          <div className="input-with-icon" style={{ flex: '1 1 200px', minWidth: '180px' }}>
            <span className="input-icon"><Search size={15} /></span>
            <input
              type="text" className="form-input"
              placeholder="Search your notes…"
              value={search} onChange={e => setSearch(e.target.value)}
              aria-label="Search notes"
            />
          </div>

          {/* Category filter */}
          <div style={{ flex: '1 1 150px', minWidth: '140px' }}>
            <select
              className="form-select"
              value={category} onChange={e => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Pinned filter */}
          <div style={{ flex: '1 1 130px', minWidth: '120px' }}>
            <select
              className="form-select"
              value={pinnedFilter} onChange={e => setPinned(e.target.value)}
              aria-label="Filter by pin status"
            >
              <option value="">All Notes</option>
              <option value="true">Pinned only</option>
              <option value="false">Unpinned only</option>
            </select>
          </div>

          {/* Clear */}
          {hasFilters && (
            <button className="btn btn-ghost btn-sm" onClick={clearFilters} aria-label="Clear filters">
              <X size={13} /> Clear
            </button>
          )}
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', marginTop: 'var(--sp-3)' }}>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', alignSelf: 'center' }}>
              <SlidersHorizontal size={11} style={{ display: 'inline', marginRight: '4px' }} />
              Filters:
            </span>
            {search && <span className="badge badge-primary">"{search}"</span>}
            {category && <span className="badge badge-neutral">{category}</span>}
            {pinnedFilter && <span className="badge badge-warning">{pinnedFilter === 'true' ? 'Pinned' : 'Unpinned'}</span>}
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: 'var(--sp-5)' }}>
          <AlertCircle size={16} style={{ flexShrink: 0 }} />{error}
        </div>
      )}

      {/* Notes */}
      {loading ? (
        <div className="loading-screen"><div className="spinner" /><span>Loading notes…</span></div>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"><BookOpen size={24} /></div>
          <h3 className="empty-title">
            {hasFilters ? 'No notes match your filters' : 'Your vault is empty'}
          </h3>
          <p className="empty-text">
            {hasFilters
              ? 'Try adjusting your search or filters to find what you\'re looking for.'
              : 'Create your first note and start organizing your thoughts.'}
          </p>
          {!hasFilters && (
            <Link to="/notes/new" className="btn btn-primary">
              <Plus size={15} /> Create Your First Note
            </Link>
          )}
          {hasFilters && (
            <button className="btn btn-secondary" onClick={clearFilters}>Clear Filters</button>
          )}
        </div>
      ) : (
        <>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 'var(--sp-4)' }}>
            {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            {hasFilters ? ' found' : ''}
          </p>
          <div className="notes-grid">
            {notes.map(note => (
              <NoteCard
                key={note._id}
                note={note}
                onTogglePin={handleTogglePin}
                onDelete={setDelete}
              />
            ))}
          </div>
        </>
      )}

      {/* Confirm delete dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete this note?"
        message="This action is permanent and cannot be undone. The note will be removed from your vault."
        confirmLabel="Delete Note"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDelete(null)}
      />
    </div>
  );
};

export default NotesPage;
