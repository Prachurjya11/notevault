import React, { useEffect, useState } from 'react';
import { FolderOpen, Plus, Pencil, Trash2, Check, X, AlertCircle, FolderPlus } from 'lucide-react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../services/api';
import { useToast } from '../components/Toast';
import ConfirmDialog from '../components/ConfirmDialog';

const CategoriesPage = () => {
  const toast = useToast();

  const [categories, setCats]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [newName, setNewName]     = useState('');
  const [creating, setCreating]   = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName]   = useState('');
  const [saving, setSaving]       = useState(false);
  const [deleteTarget, setDelete] = useState(null);

  useEffect(() => {
    document.title = 'Note Vault — Categories';
    load();
  }, []);

  const load = async () => {
    setLoading(true); setError('');
    try {
      const r = await getCategories();
      setCats(r.data.categories);
    } catch {
      setError('Failed to load categories. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async e => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const r = await createCategory({ name: newName.trim() });
      setCats(prev => [...prev, r.data.category].sort((a,b) => a.name.localeCompare(b.name)));
      setNewName('');
      toast('Category created', 'success');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to create category', 'error');
    } finally {
      setCreating(false);
    }
  };

  const startEdit = cat => { setEditingId(cat._id); setEditName(cat.name); };
  const cancelEdit = () => { setEditingId(null); setEditName(''); };

  const handleUpdate = async id => {
    if (!editName.trim()) return;
    setSaving(true);
    try {
      const r = await updateCategory(id, { name: editName.trim() });
      setCats(prev => prev.map(c => c._id === id ? r.data.category : c).sort((a,b) => a.name.localeCompare(b.name)));
      cancelEdit();
      toast('Category updated', 'success');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to update category', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCategory(deleteTarget);
      setCats(prev => prev.filter(c => c._id !== deleteTarget));
      toast('Category deleted', 'success');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to delete category', 'error');
    } finally {
      setDelete(null);
    }
  };

  const deleteName = categories.find(c => c._id === deleteTarget)?.name || '';

  return (
    <div className="page-sm">
      <div className="page-header">
        <div>
          <h1 className="page-title" style={{ display:'flex', alignItems:'center', gap:'var(--sp-3)' }}>
            <FolderOpen size={26} style={{ color:'var(--primary)' }} />
            Categories
          </h1>
          <p className="page-subtitle">Organize your notes into categories.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom:'var(--sp-5)' }}>
          <AlertCircle size={16} style={{ flexShrink:0 }} />{error}
        </div>
      )}

      {/* Create form */}
      <div className="card" style={{ marginBottom:'var(--sp-6)', padding:'var(--sp-5)' }}>
        <h2 style={{ fontSize:'var(--text-base)', fontWeight:600, marginBottom:'var(--sp-4)', display:'flex', alignItems:'center', gap:'var(--sp-2)' }}>
          <FolderPlus size={16} style={{ color:'var(--primary)' }} /> New Category
        </h2>
        <form onSubmit={handleCreate} style={{ display:'flex', gap:'var(--sp-3)' }}>
          <input
            type="text" className="form-input"
            placeholder="Category name…"
            value={newName} onChange={e => setNewName(e.target.value)}
            maxLength={50} style={{ flex:1 }}
            aria-label="New category name"
          />
          <button
            type="submit" className="btn btn-primary"
            disabled={creating || !newName.trim()}
          >
            {creating
              ? <span className="spinner" style={{ width:'1rem',height:'1rem',borderWidth:'2px' }} />
              : <><Plus size={15} />Add</>
            }
          </button>
        </form>
      </div>

      {/* List */}
      {loading ? (
        <div className="loading-screen"><div className="spinner" /><span>Loading categories…</span></div>
      ) : categories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"><FolderOpen size={24} /></div>
          <h3 className="empty-title">No categories yet</h3>
          <p className="empty-text">Create a category above to start organizing your notes.</p>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:'var(--sp-3)' }}>
          <p style={{ fontSize:'var(--text-sm)', color:'var(--text-muted)', marginBottom:'var(--sp-1)' }}>
            {categories.length} {categories.length === 1 ? 'category' : 'categories'}
          </p>
          {categories.map(cat => (
            <div
              key={cat._id}
              className="card"
              style={{ padding:'var(--sp-4) var(--sp-5)', transition:'box-shadow var(--t-base)' }}
            >
              {editingId === cat._id ? (
                /* Edit mode */
                <div style={{ display:'flex', gap:'var(--sp-2)', alignItems:'center' }}>
                  <div style={{ flex:1 }}>
                    <input
                      type="text" className="form-input"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      maxLength={50} autoFocus
                      onKeyDown={e => {
                        if (e.key === 'Enter')  handleUpdate(cat._id);
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      aria-label="Edit category name"
                    />
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleUpdate(cat._id)}
                    disabled={saving || !editName.trim()}
                    aria-label="Save"
                  >
                    {saving
                      ? <span className="spinner" style={{ width:'0.875rem',height:'0.875rem',borderWidth:'2px' }} />
                      : <Check size={14} />
                    }
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={cancelEdit} aria-label="Cancel">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                /* View mode */
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'var(--sp-3)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-3)', minWidth:0 }}>
                    <div style={{
                      width:'2.25rem', height:'2.25rem',
                      background:'var(--primary-50)', borderRadius:'var(--r-md)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'var(--primary)', flexShrink:0,
                    }}>
                      <FolderOpen size={15} />
                    </div>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontWeight:600, fontSize:'var(--text-sm)', color:'var(--text)' }} className="truncate">
                        {cat.name}
                      </div>
                      <div style={{ fontSize:'var(--text-xs)', color:'var(--text-muted)', marginTop:'1px' }}>
                        Added {new Date(cat.createdAt).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })}
                      </div>
                    </div>
                  </div>

                  <div style={{ display:'flex', gap:'var(--sp-1)', flexShrink:0 }}>
                    <button
                      className="btn btn-ghost btn-icon-sm"
                      onClick={() => startEdit(cat)}
                      aria-label={`Edit ${cat.name}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className="btn btn-ghost btn-icon-sm"
                      onClick={() => setDelete(cat._id)}
                      aria-label={`Delete ${cat.name}`}
                      style={{ color:'var(--danger)' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete category?"
        message={`"${deleteName}" will be deleted. Notes using this category will keep the category name.`}
        confirmLabel="Delete Category"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDelete(null)}
      />
    </div>
  );
};

export default CategoriesPage;
