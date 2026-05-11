import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  User,
  BarChart3,
  Settings,
  Bell,
  Shield,
  ChevronLeft,
} from 'lucide-react'

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: BarChart3, label: 'Analytics', path: '#' },
  { icon: Bell, label: 'Notifications', path: '#' },
  { icon: Settings, label: 'Settings', path: '#' },
]

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  return (
    <aside
      className={`sidebar ${collapsed ? 'collapsed' : ''}`}
      data-testid="sidebar"
    >
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Shield size={20} />
        </div>
        {!collapsed && <span className="sidebar-logo-text">VisualCI</span>}
        <button
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft size={16} className={collapsed ? 'rotated' : ''} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav" role="navigation" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? 'active' : ''}`
            }
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={20} className="sidebar-nav-icon" />
            {!collapsed && <span className="sidebar-nav-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <style>{`
        .sidebar {
          width: 240px;
          min-height: 100vh;
          background: var(--color-sidebar-bg);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          transition: width 0.2s ease;
          position: sticky;
          top: 0;
        }
        .sidebar.collapsed {
          width: 64px;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          position: relative;
        }
        .sidebar-logo-icon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-sidebar-accent);
          border-radius: 8px;
          flex-shrink: 0;
          color: white;
        }
        .sidebar-logo-text {
          font-weight: 700;
          font-size: 1.125rem;
          color: white;
          letter-spacing: -0.02em;
          flex: 1;
        }
        .sidebar-toggle {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-sidebar-text);
          padding: 4px;
          display: flex;
          border-radius: 4px;
          transition: all 0.15s;
        }
        .sidebar-toggle:hover {
          background: rgba(255,255,255,0.08);
          color: white;
        }
        .sidebar-toggle .rotated {
          transform: rotate(180deg);
        }
        .sidebar-nav {
          padding: 12px 8px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
        }
        .sidebar-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 8px;
          color: var(--color-sidebar-text);
          text-decoration: none;
          font-size: 0.9375rem;
          font-weight: 500;
          transition: all 0.15s;
          white-space: nowrap;
          overflow: hidden;
        }
        .sidebar-nav-item:hover {
          background: rgba(255,255,255,0.08);
          color: var(--color-sidebar-text-active);
          text-decoration: none;
        }
        .sidebar-nav-item.active {
          background: var(--color-sidebar-accent);
          color: white;
        }
        .sidebar-nav-icon {
          flex-shrink: 0;
        }
        .sidebar-nav-label {
          overflow: hidden;
          text-overflow: ellipsis;
        }
        @media (max-width: 768px) {
          .sidebar {
            display: none;
          }
        }
      `}</style>
    </aside>
  )
}
