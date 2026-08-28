import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Pin, FolderOpen, Plus, ArrowRight,
  BookOpen, AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getNotes, getCategories } from '../services/api';
import NoteCard from '../components/NoteCard';

const QuickAction = ({ to, icon: Icon, label, desc, color }) => (
  <Link
    to={to}
    style={{
      display: 'flex', alignItems: 'center', gap: 'var(--sp-4)',
      padding: 'var(--sp-4) var(--sp-5)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--r-xl)',
      textDecoration: 'none',
      transition: 'box-shadow var(--t-base), border-color var(--t-base), transform var(--t-base)',
      boxShadow: 'var(--shadow-xs)',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.borderColor = 'var(--gray-300)'; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
  >
    <div style={{
      width: '2.5rem', height: '2.5rem', borderRadius: 'var(--r-lg)',
      background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: color, flexShrink: 0,
    }}>
      <Icon size={18} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text)' }}>{label}</div>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '1px' }}>{desc}</div>
    </div>
    <ArrowRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
  </Link>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats]           = useState({ total: 0, pinned: 0, categories: 0 });
  const [recentNotes, setRecent]    = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');

  useEffect(() => {
    document.title = 'Note Vault — Dashboard';
    const load = async () => {
      try {
        const [nRes, cRes] = await Promise.all([getNotes(), getCategories()]);
        const notes = nRes.data.notes;
        setStats({
          total:      notes.length,
          pinned:     notes.filter(n => n.pinned).length,
          categories: cRes.data.categories.length,
        });
        setRecent(notes.slice(0, 5));
      } catch {
        setError('Failed to load dashboard data. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const STATS = [
    { label: 'Total Notes',  value: stats.total,      icon: FileText,   color: 'var(--primary)',  bg: 'var(--primary-50)'  },
    { label: 'Pinned Notes', value: stats.pinned,     icon: Pin,        color: 'var(--warning)',  bg: 'var(--warning-50)'  },
    { label: 'Categories',   value: stats.categories, icon: FolderOpen, color: 'var(--success)',  bg: 'var(--success-100)' },
  ];

  const ACTIONS = [
    { to: '/notes/new',  icon: Plus,      label: 'Create Note',       desc: 'Add a new note to your vault',  color: 'var(--primary)' },
    { to: '/notes',      icon: FileText,  label: 'View All Notes',    desc: 'Browse your entire collection', color: 'var(--accent,#0ea5e9)' },
    { to: '/pinned',     icon: Pin,       label: 'View Pinned Notes', desc: 'Your most important notes',     color: 'var(--warning)' },
    { to: '/categories', icon: FolderOpen,label: 'Manage Categories', desc: 'Organize your note categories', color: 'var(--success)' },
  ];

  if (loading) return (
    <div className="page">
      <div className="loading-screen"><div className="spinner" /><span>Loading dashboard…</span></div>
    </div>
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">{greeting}, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="page-subtitle">Here's what's happening with your notes.</p>
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          <Plus size={15} /> New Note
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 'var(--sp-6)' }}>
          <AlertCircle size={16} style={{ flexShrink: 0 }} />{error}
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 'var(--sp-5)', marginBottom: 'var(--sp-8)' }}>
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="stat-card">
            <div className="stat-icon-wrap" style={{ background: bg, color }}>
              <Icon size={20} />
            </div>
            <div>
              <div className="stat-value" style={{ color }}>{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ marginBottom: 'var(--sp-8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--sp-4)' }}>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Quick Actions</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 'var(--sp-3)' }}>
          {ACTIONS.map(a => <QuickAction key={a.to} {...a} />)}
        </div>
      </div>

      {/* Recent notes */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--sp-5)' }}>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Recent Notes</h2>
          {recentNotes.length > 0 && (
            <Link to="/notes" className="btn btn-ghost btn-sm">
              View all <ArrowRight size={13} />
            </Link>
          )}
        </div>

        {recentNotes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--sp-12)' }}>
            <div style={{ width: '3.5rem', height: '3.5rem', background: 'var(--gray-100)', borderRadius: 'var(--r-2xl)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--sp-4)', color: 'var(--gray-400)' }}>
              <BookOpen size={24} />
            </div>
            <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--sp-2)' }}>Your vault is empty</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--sp-5)', maxWidth: '320px', margin: '0 auto var(--sp-5)' }}>
              Create your first note and start organizing your thoughts.
            </p>
            <Link to="/notes/new" className="btn btn-primary">
              <Plus size={15} /> Create Your First Note
            </Link>
          </div>
        ) : (
          <div className="notes-grid">
            {recentNotes.map(note => (
              <NoteCard key={note._id} note={note} linkToDetail={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
