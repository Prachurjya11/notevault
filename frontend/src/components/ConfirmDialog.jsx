import React from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * Inline confirmation dialog — replaces window.confirm().
 *
 * Usage:
 *   const [confirm, setConfirm] = useState(null);
 *
 *   <ConfirmDialog
 *     isOpen={!!confirm}
 *     title="Delete note?"
 *     message="This action cannot be undone."
 *     confirmLabel="Delete"
 *     variant="danger"
 *     onConfirm={() => { doDelete(); setConfirm(null); }}
 *     onCancel={() => setConfirm(null)}
 *   />
 */
const ConfirmDialog = ({
  isOpen,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',   // 'danger' | 'warning' | 'primary'
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  const confirmClass = variant === 'danger'
    ? 'btn btn-danger'
    : variant === 'warning'
    ? 'btn btn-warning'
    : 'btn btn-primary';

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div className="dialog">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: 'var(--r-lg)',
            background: variant === 'danger' ? 'var(--danger-100)' : 'var(--warning-100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: variant === 'danger' ? 'var(--danger)' : 'var(--warning)',
          }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <h4 id="dialog-title" style={{ marginBottom: '0.375rem' }}>{title}</h4>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {message}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button className={confirmClass} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
