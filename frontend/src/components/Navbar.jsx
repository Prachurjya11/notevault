import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookMarked, LayoutDashboard, FileText, Pin, FolderOpen, User, LogOut, Plus, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/dashboard',  label: 'Dashboard',  icon: LayoutDashboard },
  { to: '/notes',      label: 'Notes',       icon: FileText        },
  { to: '/pinned',     label: 'Pinned',      icon: Pin             },
  { to: '/categories', label: 'Categories',  icon: FolderOpen      },
  { to: '/profile',    label: 'Profile',     icon: User            },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const close = () => setOpen(false);

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-inner">

          {/* Brand */}
          <Link
            to={user ? '/dashboard' : '/'}
            className="nav-brand"
            onClick={close}
            aria-label="Note Vault home"
          >
            <div className="nav-brand-icon" aria-hidden="true">
              <BookMarked size={16} strokeWidth={2.5} />
            </div>
            Note Vault
          </Link>

          {/* Desktop nav links */}
          {user && (
            <div className="nav-links" role="list">
              {NAV_LINKS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  role="listitem"
                  className={`nav-link${isActive(to) ? ' active' : ''}`}
                  aria-current={isActive(to) ? 'page' : undefined}
                >
                  {label}
                </Link>
              ))}
            </div>
          )}

          {/* Desktop actions */}
          <div className="nav-actions">
            {user ? (
              <>
                <Link
                  to="/notes/new"
                  className="btn btn-primary btn-sm nav-desktop-only"
                  onClick={close}
                >
                  <Plus size={14} /> New Note
                </Link>
                <button
                  className="btn btn-ghost btn-sm nav-desktop-only"
                  onClick={handleLogout}
                  aria-label="Log out"
                >
                  <LogOut size={14} /> Logout
                </button>

                {/* Mobile hamburger */}
                <button
                  className="nav-hamburger"
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  aria-label={open ? 'Close menu' : 'Open menu'}
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </button>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn btn-ghost btn-sm">Sign In</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
          </div>

        </div>
      </nav>

      {/* Mobile menu */}
      {user && (
        <div
          id="mobile-menu"
          className={`mobile-menu${open ? ' open' : ''}`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link${isActive(to) ? ' active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.625rem 0.75rem' }}
              onClick={close}
              aria-current={isActive(to) ? 'page' : undefined}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}

          <hr className="divider" style={{ margin: '0.5rem 0' }} />

          <Link
            to="/notes/new"
            className="btn btn-primary btn-sm"
            style={{ justifyContent: 'center' }}
            onClick={close}
          >
            <Plus size={14} /> New Note
          </Link>
          <button
            className="btn btn-ghost btn-sm"
            style={{ justifyContent: 'center', marginTop: '0.25rem' }}
            onClick={handleLogout}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
