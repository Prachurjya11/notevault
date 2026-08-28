import React from 'react';
import { Link } from 'react-router-dom';
import { Pin, PinOff, Pencil, Trash2 } from 'lucide-react';

/**
 * Reusable note card used by NotesPage, PinnedNotesPage, and DashboardPage.
 *
 * Props:
 *   note         - note object from API
 *   onTogglePin  - (id) => void
 *   onDelete     - (id) => void   (optional — omit on dashboard)
 *   linkToDetail - bool (default true)
 */
const NoteCard = ({ note, onTogglePin, onDelete, linkToDetail = true }) => {
  const TitleEl = linkToDetail ? Link : 'span';
  const titleProps = linkToDetail
    ? { to: `/notes/${note._id}`, style: { textDecoration: 'none', color: 'inherit' } }
    : {};

  const formattedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className={`note-card${note.pinned ? ' is-pinned' : ''}`}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
        <TitleEl {...titleProps}>
          <h3 className="note-title">{note.title}</h3>
        </TitleEl>

        {/* Actions — visible on hover */}
        <div className="note-card-actions" style={{ flexShrink: 0 }}>
          {onTogglePin && (
            <button
              className="btn btn-ghost btn-icon-sm"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onTogglePin(note._id); }}
              title={note.pinned ? 'Unpin' : 'Pin'}
              aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
            >
              {note.pinned
                ? <PinOff size={14} style={{ color: 'var(--warning)' }} />
                : <Pin size={14} />
              }
            </button>
          )}
          {linkToDetail && (
            <Link
              to={`/notes/${note._id}/edit`}
              className="btn btn-ghost btn-icon-sm"
              onClick={(e) => e.stopPropagation()}
              title="Edit note"
              aria-label="Edit note"
            >
              <Pencil size={14} />
            </Link>
          )}
          {onDelete && (
            <button
              className="btn btn-ghost btn-icon-sm"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(note._id); }}
              title="Delete note"
              aria-label="Delete note"
              style={{ color: 'var(--danger)' }}
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Excerpt */}
      {note.content && (
        <p className="note-excerpt">{note.content}</p>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', alignItems: 'center' }}>
        {note.pinned && (
          <span className="badge badge-pin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            <Pin size={10} />Pinned
          </span>
        )}
        {note.category && (
          <span className="badge badge-primary">{note.category}</span>
        )}
        {note.tags && note.tags.map((tag) => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>

      {/* Date */}
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 'auto', paddingTop: '0.25rem' }}>
        {formattedDate}
      </div>
    </article>
  );
};

export default NoteCard;
