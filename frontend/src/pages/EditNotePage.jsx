import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Pin, Tag, FolderOpen, AlertCircle, Pencil } from 'lucide-react';
import { getNoteById, updateNote, getCategories } from '../services/api';
import { useToast } from '../components/Toast';

const EditNotePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm]       = useState({ title:'', content:'', category:'', tags:'', pinned:false });
  const [categories, setCats] = useState([]);
  const [error, setError]     = useState('');
  const [fetching, setFetch]  = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    document.title = 'Note Vault — Edit Note';
    const load = async () => {
      try {
        const [nRes, cRes] = await Promise.all([getNoteById(id), getCategories()]);
        const n = nRes.data.note;
        setForm({
          title:    n.title,
          content:  n.content,
          category: n.category || '',
          tags:     n.tags ? n.tags.join(', ') : '',
          pinned:   n.pinned,
        });
        setCats(cRes.data.categories);
        document.title = `Note Vault — Edit: ${n.title}`;
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load note.');
      } finally {
        setFetch(false);
      }
    };
    load();
  }, [id]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.title.trim())   return setError('Title is required.');
    if (!form.content.trim()) return setError('Content is required.');

    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    setSaving(true);
    try {
      await updateNote(id, { title:form.title.trim(), content:form.content.trim(), category:form.category, tags, pinned:form.pinned });
      toast('Note updated successfully', 'success');
      navigate(`/notes/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update note.');
    } finally {
      setSaving(false);
    }
  };

  if (fetching) return (
    <div className="page-sm">
      <div className="loading-screen"><div className="spinner" /><span>Loading note…</span></div>
    </div>
  );

  return (
    <div className="page-sm">
      <Link to={`/notes/${id}`} className="back-link"><ArrowLeft size={15} /> Back to Note</Link>

      <div className="page-header" style={{ marginBottom:'var(--sp-6)' }}>
        <div>
          <h1 className="page-title" style={{ display:'flex', alignItems:'center', gap:'var(--sp-3)' }}>
            <Pencil size={24} style={{ color:'var(--primary)' }} />
            Edit Note
          </h1>
          <p className="page-subtitle">Make changes to your note below.</p>
        </div>
      </div>

      <div className="card" style={{ padding:'var(--sp-8)' }}>
        {error && (
          <div className="alert alert-error">
            <AlertCircle size={16} style={{ flexShrink:0 }} />{error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Title <span style={{ color:'var(--danger)' }}>*</span>
            </label>
            <input
              id="title" type="text" name="title" className="form-input"
              value={form.title} onChange={handleChange} required autoFocus
              style={{ fontSize:'var(--text-lg)', fontWeight:600 }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="content">
              Content <span style={{ color:'var(--danger)' }}>*</span>
            </label>
            <textarea
              id="content" name="content" className="form-textarea"
              value={form.content} onChange={handleChange} required rows={10}
            />
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'var(--sp-4)' }}>
            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label" htmlFor="category">
                <FolderOpen size={13} style={{ display:'inline', marginRight:'4px', verticalAlign:'middle' }} />
                Category
              </label>
              <select id="category" name="category" className="form-select" value={form.category} onChange={handleChange}>
                <option value="">No Category</option>
                {categories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label" htmlFor="tags">
                <Tag size={13} style={{ display:'inline', marginRight:'4px', verticalAlign:'middle' }} />
                Tags
              </label>
              <input
                id="tags" type="text" name="tags" className="form-input"
                placeholder="work, ideas, todo"
                value={form.tags} onChange={handleChange}
              />
              <span className="form-hint">Separate tags with commas</span>
            </div>
          </div>

          <div style={{ margin:'var(--sp-5) 0', padding:'var(--sp-4)', background:'var(--gray-50)', borderRadius:'var(--r-lg)', border:'1px solid var(--border)' }}>
            <label className="form-label" style={{ display:'flex', alignItems:'center', gap:'var(--sp-3)', cursor:'pointer', marginBottom:0 }}>
              <input
                type="checkbox" name="pinned"
                checked={form.pinned} onChange={handleChange}
                style={{ width:'1rem', height:'1rem', accentColor:'var(--primary)', cursor:'pointer' }}
              />
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-2)' }}>
                  <Pin size={14} style={{ color:'var(--warning)' }} />
                  <span>Pin this note</span>
                </div>
                <span style={{ fontSize:'var(--text-xs)', color:'var(--text-muted)', fontWeight:400 }}>
                  Pinned notes appear at the top of your list
                </span>
              </div>
            </label>
          </div>

          <div style={{ display:'flex', gap:'var(--sp-3)', marginTop:'var(--sp-2)' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving
                ? <><span className="spinner" style={{ width:'1rem',height:'1rem',borderWidth:'2px' }} />Saving…</>
                : <><Save size={15} />Save Changes</>
              }
            </button>
            <Link to={`/notes/${id}`} className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditNotePage;
