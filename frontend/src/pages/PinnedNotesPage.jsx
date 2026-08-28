import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pin, Plus, AlertCircle } from 'lucide-react';
import { getNotes, deleteNote, togglePin } from '../services/api';
import { useToast } from '../components/Toast';
import ConfirmDialog from '../components/ConfirmDialog';
import NoteCard from '../components/NoteCard';

const PinnedNotesPage = () => {
  const toast = useToast();

  const [notes, setNotes]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [deleteTarget, setDelete] = useState(null);

  useEffect(() => {
    document.title = 'Note Vault — Pinned Notes';
    const load = async () => {
      setLoading(true); setError('');
      try {
        const r = await getNotes({ pinned: 'true' });
        setNotes(r.data.notes);
      } catch {
        setError('Failed to load pinned notes. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleUnpin = async (id) => {
    try {
      const r = await togglePin(id);
      if (!r.data.note.pinned) {
        setNotes(prev => prev.filter(n => n._id !== id));
        toast('Note unpinned', 'success');
      }
    } catch {
      toast('Failed to unpin note', 'error');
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

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
            <Pin size={28} style={{ color: 'var(--warning)' }} />
            Pinned Notes
          </h1>
          <p className="page-subtitle">Your most important notes, all in one place.</p>
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          <Plus size={15} /> New Note
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 'var(--sp-5)' }}>
          <AlertCircle size={16} style={{ flexShrink: 0 }} />{error}
        </div>
      )}

      {loading ? (
        <div className="loading-screen"><div className="spinner" /><span>Loading pinned notes…</span></div>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" style={{ background: 'var(--warning-100)', color: 'var(--warning)' }}>
            <Pin size={24} />
          </div>
          <h3 className="empty-title">No pinned notes yet</h3>
          <p className="empty-text">
            Pin important notes to quickly access them here. Open any note and click the pin icon.
          </p>
          <Link to="/notes" className="btn btn-secondary">
            Browse All Notes
          </Link>
        </div>
      ) : (
        <>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 'var(--sp-4)' }}>
            {notes.length} pinned {notes.length === 1 ? 'note' : 'notes'}
          </p>
          <div className="notes-grid">
            {notes.map(note => (
              <NoteCard
                key={note._id}
                note={note}
                onTogglePin={handleUnpin}
                onDelete={setDelete}
              />
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete this note?"
        message="This action is permanent and cannot be undone."
        confirmLabel="Delete Note"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDelete(null)}
      />
    </div>
  );
};

export default PinnedNotesPage;
