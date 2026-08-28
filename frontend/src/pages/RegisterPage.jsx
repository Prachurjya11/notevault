import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { BookMarked, User, Mail, Lock, Eye, EyeOff, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, user, loading: authLoading } = useAuth();

  const [form, setForm]         = useState({ name:'', email:'', password:'', confirmPassword:'' });
  const [showPw, setShowPw]     = useState(false);
  const [showCp, setShowCp]     = useState(false);
  const [error, setError]       = useState('');
  const [submitting, setSubmit] = useState(false);

  if (!authLoading && user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setSubmit(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmit(false);
    }
  };

  const isValid = form.name && form.email && form.password && form.confirmPassword;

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
            Create your account
          </h1>
          <p style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>
            Create your Note Vault account.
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
            <label className="form-label" htmlFor="name">Full name</label>
            <div className="input-with-icon">
              <span className="input-icon"><User size={15} /></span>
              <input
                id="name" type="text" name="name"
                className="form-input"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required autoComplete="name" autoFocus
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <div className="input-with-icon">
              <span className="input-icon"><Mail size={15} /></span>
              <input
                id="email" type="email" name="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-with-action">
              <input
                id="password" type={showPw ? 'text' : 'password'} name="password"
                className="form-input"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
                required autoComplete="new-password"
                style={{ paddingLeft:'0.875rem' }}
              />
              <button type="button" className="input-action-btn" onClick={() => setShowPw(s=>!s)} aria-label={showPw?'Hide':'Show'}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
            <div className="input-with-action">
              <input
                id="confirmPassword" type={showCp ? 'text' : 'password'} name="confirmPassword"
                className="form-input"
                placeholder="Repeat your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required autoComplete="new-password"
                style={{ paddingLeft:'0.875rem' }}
              />
              <button type="button" className="input-action-btn" onClick={() => setShowCp(s=>!s)} aria-label={showCp?'Hide':'Show'}>
                {showCp ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width:'100%', justifyContent:'center', padding:'0.75rem', marginTop:'var(--sp-2)' }}
            disabled={submitting || !isValid}
          >
            {submitting
              ? <><span className="spinner" style={{ width:'1rem',height:'1rem',borderWidth:'2px' }} /> Creating account…</>
              : <><UserPlus size={16} /> Create Account</>
            }
          </button>
        </form>

        <p style={{ textAlign:'center', marginTop:'var(--sp-6)', fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ fontWeight:600, color:'var(--primary)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
