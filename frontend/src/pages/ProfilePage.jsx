import React, { useState } from 'react';
import { User, Mail, Lock, Save, Eye, EyeOff, AlertCircle, CheckCircle, Shield, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import { useToast } from '../components/Toast';

// Section wrapper
const Section = ({ title, icon: Icon, children }) => (
  <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--sp-3)',
      marginBottom: 'var(--sp-6)',
      paddingBottom: 'var(--sp-5)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: '2.25rem', height: '2.25rem',
        background: 'var(--primary-50)', borderRadius: 'var(--r-md)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--primary)',
      }}>
        <Icon size={16} />
      </div>
      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{title}</h2>
    </div>
    {children}
  </div>
);

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const toast = useToast();

  const initials = user?.name
    ? user.name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '—';

  // Personal info form
  const [info, setInfo]         = useState({ name: user?.name || '', email: user?.email || '' });
  const [infoError, setInfoErr] = useState('');
  const [savingInfo, setSaveInfo] = useState(false);

  // Security form
  const [sec, setSec]           = useState({ password: '', confirmPassword: '' });
  const [showPw, setShowPw]     = useState(false);
  const [showCp, setShowCp]     = useState(false);
  const [secError, setSecErr]   = useState('');
  const [savingSec, setSaveSec] = useState(false);

  React.useEffect(() => { document.title = 'Note Vault — Profile'; }, []);

  /* ── Personal info ── */
  const handleInfoChange = e => setInfo({ ...info, [e.target.name]: e.target.value });

  const handleInfoSubmit = async e => {
    e.preventDefault();
    setInfoErr('');
    if (!info.name.trim())  return setInfoErr('Name cannot be empty.');
    if (!info.email.trim()) return setInfoErr('Email cannot be empty.');

    setSaveInfo(true);
    try {
      const r = await updateProfile({ name: info.name.trim(), email: info.email.trim() });
      updateUser(r.data.user);
      toast('Profile updated successfully', 'success');
    } catch (err) {
      setInfoErr(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaveInfo(false);
    }
  };

  /* ── Security ── */
  const handleSecChange = e => setSec({ ...sec, [e.target.name]: e.target.value });

  const handleSecSubmit = async e => {
    e.preventDefault();
    setSecErr('');
    if (sec.password.length < 6)             return setSecErr('Password must be at least 6 characters.');
    if (sec.password !== sec.confirmPassword) return setSecErr('Passwords do not match.');

    setSaveSec(true);
    try {
      await updateProfile({ password: sec.password });
      setSec({ password: '', confirmPassword: '' });
      toast('Password changed successfully', 'success');
    } catch (err) {
      setSecErr(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setSaveSec(false);
    }
  };

  return (
    <div className="page-sm">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Manage your account settings.</p>
        </div>
      </div>

      {/* ── Profile header card ── */}
      <div className="card" style={{ marginBottom: 'var(--sp-5)', padding: 'var(--sp-6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-5)', flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{
            width: '5rem', height: '5rem', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--accent,#0ea5e9))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 'var(--text-2xl)', fontWeight: 800,
            flexShrink: 0,
            boxShadow: '0 4px 12px rgba(79,70,229,0.25)',
          }}>
            {initials}
          </div>
          <div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em' }}>
              {user?.name}
            </h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 'var(--sp-1)' }}>
              {user?.email}
            </p>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
              marginTop: 'var(--sp-2)',
              fontSize: 'var(--text-xs)', color: 'var(--text-muted)',
              background: 'var(--gray-100)', borderRadius: 'var(--r-full)',
              padding: '0.25rem 0.75rem',
            }}>
              <Calendar size={11} />
              Member since {memberSince}
            </div>
          </div>
        </div>
      </div>

      {/* ── Personal Information ── */}
      <Section title="Personal Information" icon={User}>
        {infoError && (
          <div className="alert alert-error" style={{ marginBottom: 'var(--sp-5)' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />{infoError}
          </div>
        )}
        <form onSubmit={handleInfoSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <div className="input-with-icon">
              <span className="input-icon"><User size={15} /></span>
              <input
                id="name" type="text" name="name" className="form-input"
                value={info.name} onChange={handleInfoChange}
                required autoComplete="name"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-with-icon">
              <span className="input-icon"><Mail size={15} /></span>
              <input
                id="email" type="email" name="email" className="form-input"
                value={info.email} onChange={handleInfoChange}
                required autoComplete="email"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={savingInfo}>
            {savingInfo
              ? <><span className="spinner" style={{ width: '1rem', height: '1rem', borderWidth: '2px' }} />Saving…</>
              : <><Save size={15} />Save Changes</>
            }
          </button>
        </form>
      </Section>

      {/* ── Security ── */}
      <Section title="Security" icon={Shield}>
        <div style={{
          background: 'var(--gray-50)', border: '1px solid var(--border)',
          borderRadius: 'var(--r-lg)', padding: 'var(--sp-4)',
          marginBottom: 'var(--sp-5)',
          fontSize: 'var(--text-sm)', color: 'var(--text-secondary)',
          display: 'flex', alignItems: 'center', gap: 'var(--sp-3)',
        }}>
          <Lock size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          Leave the password fields empty if you don't want to change your password.
        </div>

        {secError && (
          <div className="alert alert-error" style={{ marginBottom: 'var(--sp-5)' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />{secError}
          </div>
        )}

        <form onSubmit={handleSecSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="password">New Password</label>
            <div className="input-with-action">
              <input
                id="password" type={showPw ? 'text' : 'password'} name="password"
                className="form-input"
                placeholder="At least 6 characters"
                value={sec.password} onChange={handleSecChange}
                autoComplete="new-password"
                style={{ paddingLeft: '0.875rem' }}
              />
              <button type="button" className="input-action-btn" onClick={() => setShowPw(s => !s)} aria-label={showPw ? 'Hide' : 'Show'}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">Confirm New Password</label>
            <div className="input-with-action">
              <input
                id="confirmPassword" type={showCp ? 'text' : 'password'} name="confirmPassword"
                className="form-input"
                placeholder="Repeat new password"
                value={sec.confirmPassword} onChange={handleSecChange}
                autoComplete="new-password"
                style={{ paddingLeft: '0.875rem' }}
              />
              <button type="button" className="input-action-btn" onClick={() => setShowCp(s => !s)} aria-label={showCp ? 'Hide' : 'Show'}>
                {showCp ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit" className="btn btn-primary"
            disabled={savingSec || !sec.password}
          >
            {savingSec
              ? <><span className="spinner" style={{ width: '1rem', height: '1rem', borderWidth: '2px' }} />Updating…</>
              : <><Shield size={15} />Update Password</>
            }
          </button>
        </form>
      </Section>
    </div>
  );
};

export default ProfilePage;
