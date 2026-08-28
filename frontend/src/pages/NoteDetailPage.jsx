import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Pin, PinOff, Pencil, Trash2, Calendar, Clock, FolderOpen, AlertCircle } from 'lucide-react';
import { getNoteById, deleteNote, togglePin } from '../services/api';
import { useToast } from '../components/Toast';
import ConfirmDialog from '../components/ConfirmDialog';

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [note, setNote]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [pinning, setPinning]     = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await getNoteById(id);
        setNote(r.data.note);
        document.title = `Note Vault — ${r.data.note.title}`;
      } catch (err) {
        setError(err.response?.data?.message || 'Note not found or you do not have access.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleTogglePin = async () => {
    setPinning(true);
    try {
      const r = await togglePin(id);
      setNote(r.data.note);
      toast(r.data.note.pinned ? 'Note pinned' : 'Note unpinned', 'success');
    } catch {
      toast('Failed to update pin status', 'error');
    } finally {
      setPinning(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteNote(id);
      toast('Note deleted', 'success');
      navigate('/notes');
    } catch {
      toast('Failed to delete note', 'error');
      setShowDelete(false);
    }
  };

  if (loading) return (
    <div className="page">
      <div className="loading-screen"><div className="spinner" /><span>Loading note…</span></div>
    </div>
  );

  if (error) return (
    <div className="page-sm">
      <Link to="/notes" className="back-link"><ArrowLeft size={15} /> Back to Notes</Link>
      <div className="alert alert-error"><AlertCircle size={16} style={{ flexShrink:0 }} />{error}</div>
    </div>
  );

  const created = new Date(note.createdAt).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' });
  const updated = new Date(note.updatedAt).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' });
  const updatedTime = new Date(note.updatedAt).toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit' });

  return (
    <div className="page-sm" style={{ animation:'fadeUp 0.25s ease both' }}>

      {/* Back */}
      <Link to="/notes" className="back-link">
        <ArrowLeft size={15} /> Back to Notes
      </Link>

      {/* Main card */}
      <div className="card" style={{ padding:'var(--sp-8)' }}>

        {/* Actions bar */}
        <div style={{ display:'flex', gap:'var(--sp-2)', justifyContent:'flex-end', marginBottom:'var(--sp-6)', flexWrap:'wrap' }}>
          <button
            className={`btn btn-secondary btn-sm`}
            onClick={handleTogglePin}
            disabled={pinning}
            aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            {note.pinned
              ? <><PinOff size={14} style={{ color:'var(--warning)' }} /> Unpin</>
              : <><Pin size={14} /> Pin</>
            }
          </button>
          <Link to={`/notes/${note._id}/edit`} className="btn btn-secondary btn-sm">
            <Pencil size={14} /> Edit
          </Link>
          <button className="btn btn-danger btn-sm" onClick={() => setShowDelete(true)}>
            <Trash2 size={14} /> Delete
          </button>
        </div>

        {/* Pin badge */}
        {note.pinned && (
          <div style={{ marginBottom:'var(--sp-4)' }}>
            <span className="badge badge-pin"><Pin size={10} /> Pinned</span>
          </div>
        )}

        {/* Title */}
        <h1 style={{
          fontSize:'clamp(1.5rem,3vw,2rem)',
          fontWeight:800,
          letterSpacing:'-0.025em',
          lineHeight:1.2,
          marginBottom:'var(--sp-5)',
        }}>
          {note.title}
        </h1>

        {/* Meta row */}
        <div style={{
          display:'flex', flexWrap:'wrap', gap:'var(--sp-3)',
          alignItems:'center',
          paddingBottom:'var(--sp-5)',
          borderBottom:'1px solid var(--border)',
          marginBottom:'var(--sp-6)',
        }}>
          {note.category && (
            <div style={{ display:'flex', alignItems:'center', gap:'0.3rem', fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>
              <FolderOpen size={13} />
              <span className="badge badge-primary">{note.category}</span>
            </div>
          )}
          {note.tags && note.tags.length > 0 && (
            <div style={{ display:'flex', gap:'0.3rem', flexWrap:'wrap' }}>
              {note.tags.map(tag => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{
          fontSize:'var(--text-base)',
          lineHeight:1.8,
          color:'var(--text)',
          whiteSpace:'pre-wrap',
          wordBreak:'break-word',
          minHeight:'120px',
        }}>
          {note.content}
        </div>

        {/* Timestamps */}
        <div style={{
          marginTop:'var(--sp-8)',
          paddingTop:'var(--sp-5)',
          borderTop:'1px solid var(--border)',
          display:'flex', flexWrap:'wrap', gap:'var(--sp-5)',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', fontSize:'var(--text-xs)', color:'var(--text-muted)' }}>
            <Calendar size={12} />
            <span>Created {created}</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', fontSize:'var(--text-xs)', color:'var(--text-muted)' }}>
            <Clock size={12} />
            <span>Updated {updated} at {updatedTime}</span>
          </div>
        </div>
      </div>

      {/* Confirm delete */}
      <ConfirmDialog
        isOpen={showDelete}
        title="Delete this note?"
        message={`"${note.title}" will be permanently deleted and cannot be recovered.`}
        confirmLabel="Delete Note"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
};

export default NoteDetailPage;
