import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { BookMarked, Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, user, loading: authLoading } = useAuth();

  const [form, setForm]         = useState({ email: '', password: '' });
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [submitting, setSubmit] = useState(false);

  if (!authLoading && user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmit(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setSubmit(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">

        {/* Logo */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:'var(--sp-8)' }}>
          <div style={{
            width:'3rem', height:'3rem',
            background:'linear-gradient(135deg,var(--primary),var(--accent,#0ea5e9))',
            borderRadius:'var(--r-xl)',
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'#fff', marginBottom:'var(--sp-3)',
            boxShadow:'0 4px 12px rgba(79,70,229,0.25)',
          }}>
            <BookMarked size={22} strokeWidth={2.5} />
          </div>
          <h1 style={{ fontSize:'var(--text-2xl)', letterSpacing:'-0.02em', marginBottom:'var(--sp-1)' }}>
            Welcome back
          </h1>
          <p style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>
            Sign in to access your notes.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={16} style={{ flexShrink:0, marginTop:'1px' }} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <div className="input-with-icon">
              <span className="input-icon"><Mail size={15} /></span>
              <input
                id="email"
                type="email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                autoFocus
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-with-action">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                name="password"
                className="form-input"
                placeholder="Your password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                style={{ paddingLeft:'0.875rem' }}
              />
              <button
                type="button"
                className="input-action-btn"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            style={{ width:'100%', justifyContent:'center', padding:'0.75rem', marginTop:'var(--sp-2)' }}
            disabled={submitting || !form.email || !form.password}
          >
            {submitting
              ? <><span className="spinner" style={{ width:'1rem',height:'1rem',borderWidth:'2px' }} /> Signing in…</>
              : <><LogIn size={16} /> Sign In</>
            }
          </button>
        </form>

        {/* Footer link */}
        <p style={{ textAlign:'center', marginTop:'var(--sp-6)', fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ fontWeight:600, color:'var(--primary)' }}>
            Create your vault
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
