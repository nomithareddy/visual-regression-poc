import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Sun, Moon, Bell, LogOut, User, Menu, X, Shield } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <>
      <header className="navbar" data-testid="navbar">
        <div className="navbar-left">
          {/* Mobile logo */}
          <div className="navbar-mobile-logo hide-desktop">
            <Shield size={18} />
            <span>VisualCI</span>
          </div>
        </div>

        <div className="navbar-right">
          {/* Notifications */}
          <button className="navbar-icon-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-dot" />
          </button>

          {/* Theme toggle */}
          <button
            className="navbar-icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            data-testid="theme-toggle"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* User avatar */}
          <div className="user-menu-wrapper">
            <button
              className="user-avatar-btn"
              onClick={() => setUserMenuOpen((v) => !v)}
              aria-label="User menu"
              data-testid="user-avatar"
            >
              <div className="user-avatar">
                {initials}
              </div>
              <div className="user-info hide-mobile">
                <span className="user-name">{user?.name}</span>
                <span className="user-role">{user?.role}</span>
              </div>
            </button>

            {userMenuOpen && (
              <div className="user-dropdown" data-testid="user-dropdown">
                <div className="user-dropdown-header">
                  <div className="user-avatar">{initials}</div>
                  <div>
                    <div className="user-dropdown-name">{user?.name}</div>
                    <div className="user-dropdown-email">{user?.email}</div>
                  </div>
                </div>
                <div className="user-dropdown-divider" />
                <Link
                  to="/profile"
                  className="user-dropdown-item"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User size={16} />
                  <span>Profile</span>
                </Link>
                <button className="user-dropdown-item danger" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="navbar-icon-btn hide-desktop"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Mobile menu"
            data-testid="mobile-menu-btn"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="mobile-nav-overlay" data-testid="mobile-menu">
          <nav className="mobile-nav">
            <Link to="/dashboard" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
            <Link to="/profile" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
              Profile
            </Link>
            <button className="mobile-nav-item danger" onClick={handleLogout}>
              Sign out
            </button>
          </nav>
        </div>
      )}

      {userMenuOpen && (
        <div
          className="dropdown-backdrop"
          onClick={() => setUserMenuOpen(false)}
        />
      )}

      <style>{`
        .navbar {
          height: 64px;
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--space-6);
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
        }
        .navbar-left, .navbar-right {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .navbar-mobile-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-weight: 700;
          font-size: 1rem;
          color: var(--color-text-primary);
        }
        .navbar-icon-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-text-secondary);
          border-radius: var(--radius-md);
          position: relative;
          transition: all var(--transition-fast);
        }
        .navbar-icon-btn:hover {
          background: var(--color-bg-hover);
          color: var(--color-text-primary);
        }
        .notification-dot {
          width: 8px;
          height: 8px;
          background: var(--color-danger);
          border-radius: 50%;
          position: absolute;
          top: 8px;
          right: 8px;
          border: 2px solid var(--color-bg-secondary);
        }
        .user-menu-wrapper {
          position: relative;
        }
        .user-avatar-btn {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: var(--radius-md);
          transition: background var(--transition-fast);
        }
        .user-avatar-btn:hover {
          background: var(--color-bg-hover);
        }
        .user-avatar {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 0.8125rem;
          flex-shrink: 0;
        }
        .user-info {
          text-align: left;
        }
        .user-name {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-primary);
          line-height: 1.3;
        }
        .user-role {
          display: block;
          font-size: 0.75rem;
          color: var(--color-text-muted);
          text-transform: capitalize;
          line-height: 1.3;
        }
        .user-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 240px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          z-index: var(--z-dropdown);
          overflow: hidden;
        }
        .user-dropdown-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4);
        }
        .user-dropdown-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-primary);
        }
        .user-dropdown-email {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }
        .user-dropdown-divider {
          height: 1px;
          background: var(--color-border);
          margin: 0 var(--space-3);
        }
        .user-dropdown-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          text-decoration: none;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          transition: all var(--transition-fast);
        }
        .user-dropdown-item:hover {
          background: var(--color-bg-hover);
          color: var(--color-text-primary);
        }
        .user-dropdown-item.danger {
          color: var(--color-danger);
        }
        .user-dropdown-item.danger:hover {
          background: var(--color-danger-subtle);
        }
        .dropdown-backdrop {
          position: fixed;
          inset: 0;
          z-index: calc(var(--z-dropdown) - 1);
        }
        .mobile-nav-overlay {
          position: fixed;
          inset: 64px 0 0 0;
          background: var(--color-bg-secondary);
          z-index: var(--z-sticky);
          border-top: 1px solid var(--color-border);
        }
        .mobile-nav {
          display: flex;
          flex-direction: column;
          padding: var(--space-4);
        }
        .mobile-nav-item {
          display: block;
          padding: var(--space-4);
          color: var(--color-text-primary);
          font-weight: 500;
          border-radius: var(--radius-md);
          text-decoration: none;
          background: none;
          border: none;
          font-size: 1rem;
          cursor: pointer;
          font-family: var(--font-sans);
          text-align: left;
        }
        .mobile-nav-item:hover {
          background: var(--color-bg-hover);
        }
        .mobile-nav-item.danger {
          color: var(--color-danger);
        }
      `}</style>
    </>
  )
}
