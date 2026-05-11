import { useState } from 'react'
import {
  Mail,
  MapPin,
  Calendar,
  Shield,
  Edit2,
  Camera,
  Github,
  Twitter,
  Globe,
  CheckCircle,
} from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { useAuth } from '../hooks/useAuth'

export default function ProfilePage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'settings'>('overview')

  const initials = user?.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  const ACTIVITY = [
    { action: 'Created new order ORD-042', time: '2 hours ago', type: 'order' },
    { action: 'Updated profile settings', time: '1 day ago', type: 'settings' },
    { action: 'Logged in from new device', time: '2 days ago', type: 'security' },
    { action: 'Exported Q4 report', time: '3 days ago', type: 'report' },
    { action: 'Joined the platform', time: 'Jan 1, 2024', type: 'join' },
  ]

  return (
    <div className="app-layout" data-testid="profile-page">
      <Sidebar />
      <div className="main-content">
        <Navbar />

        <main className="page-content">
          <h1 className="page-title" style={{ marginBottom: 'var(--space-6)' }}>My Profile</h1>

          <div className="profile-layout">
            {/* Profile Card */}
            <aside className="profile-sidebar">
              <div className="profile-card card" data-testid="profile-card">
                {/* Avatar section */}
                <div className="profile-avatar-section">
                  <div className="profile-avatar-wrapper">
                    <div className="profile-avatar">{initials}</div>
                    <button className="avatar-edit-btn" aria-label="Change photo">
                      <Camera size={14} />
                    </button>
                  </div>
                  <div className="profile-verified">
                    <CheckCircle size={16} />
                    <span>Verified Account</span>
                  </div>
                </div>

                {/* User info */}
                <div className="profile-info">
                  <h2 className="profile-name">{user?.name}</h2>
                  <span className={`badge badge-primary profile-role`}>
                    <Shield size={12} />
                    {user?.role}
                  </span>
                </div>

                {/* Details */}
                <div className="profile-details">
                  {[
                    { icon: Mail, value: user?.email },
                    { icon: MapPin, value: 'San Francisco, CA' },
                    { icon: Calendar, value: 'Joined January 2024' },
                  ].map((item, i) => (
                    <div key={i} className="profile-detail-row">
                      <item.icon size={16} />
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Social links */}
                <div className="profile-social">
                  {[
                    { icon: Github, label: 'GitHub' },
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Globe, label: 'Website' },
                  ].map((s) => (
                    <button key={s.label} className="social-btn" aria-label={s.label}>
                      <s.icon size={18} />
                    </button>
                  ))}
                </div>

                <button className="btn btn-primary" style={{ width: '100%' }}>
                  <Edit2 size={16} />
                  Edit Profile
                </button>
              </div>

              {/* Stats card */}
              <div className="profile-stats card">
                {[
                  { label: 'Orders', value: '147' },
                  { label: 'Revenue', value: '$14.2K' },
                  { label: 'Sessions', value: '382' },
                ].map((s) => (
                  <div key={s.label} className="profile-stat">
                    <div className="profile-stat-value">{s.value}</div>
                    <div className="profile-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Main content */}
            <div className="profile-main">
              {/* Tabs */}
              <div className="profile-tabs">
                {(['overview', 'activity', 'settings'] as const).map((tab) => (
                  <button
                    key={tab}
                    className={`profile-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div className="tab-content card">
                  <h3 style={{ marginBottom: 'var(--space-4)' }}>About</h3>
                  <p style={{ lineHeight: 1.8, marginBottom: 'var(--space-6)' }}>
                    Platform administrator with full access to all features. Manages user accounts,
                    order processing, and system configuration. Dedicated to maintaining platform
                    quality and performance standards.
                  </p>
                  <h3 style={{ marginBottom: 'var(--space-4)' }}>Skills & Expertise</h3>
                  <div className="skills-grid">
                    {['React', 'TypeScript', 'Playwright', 'Percy', 'CI/CD', 'Docker'].map((skill) => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="tab-content card">
                  <h3 style={{ marginBottom: 'var(--space-5)' }}>Recent Activity</h3>
                  <div className="activity-list">
                    {ACTIVITY.map((item, i) => (
                      <div key={i} className="activity-item">
                        <div className="activity-dot" />
                        <div className="activity-content">
                          <p className="activity-action">{item.action}</p>
                          <span className="activity-time">{item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="tab-content card">
                  <h3 style={{ marginBottom: 'var(--space-6)' }}>Account Settings</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                    {[
                      { label: 'Full Name', value: user?.name, type: 'text' },
                      { label: 'Email Address', value: user?.email, type: 'email' },
                      { label: 'Location', value: 'San Francisco, CA', type: 'text' },
                    ].map((field) => (
                      <div key={field.label} className="form-group">
                        <label className="form-label">{field.label}</label>
                        <input
                          type={field.type}
                          className="form-input"
                          defaultValue={field.value}
                        />
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
                      <button className="btn btn-secondary">Cancel</button>
                      <button className="btn btn-primary">Save Changes</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .page-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-primary);
        }
        .profile-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: var(--space-6);
          align-items: start;
        }
        .profile-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          position: sticky;
          top: calc(64px + var(--space-8));
        }
        .profile-card {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }
        .profile-avatar-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
        }
        .profile-avatar-wrapper {
          position: relative;
        }
        .profile-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
        }
        .avatar-edit-btn {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: var(--color-primary);
          color: white;
          border: 2px solid var(--color-bg-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .profile-verified {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: 0.8125rem;
          color: var(--color-success);
          font-weight: 500;
        }
        .profile-info {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
        }
        .profile-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text-primary);
        }
        .profile-role {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          text-transform: capitalize;
        }
        .profile-details {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .profile-detail-row {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }
        .profile-detail-row svg {
          flex-shrink: 0;
          color: var(--color-text-muted);
        }
        .profile-social {
          display: flex;
          justify-content: center;
          gap: var(--space-3);
        }
        .social-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-bg-tertiary);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .social-btn:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }
        .profile-stats {
          display: flex;
          justify-content: space-around;
          padding: var(--space-5);
        }
        .profile-stat {
          text-align: center;
        }
        .profile-stat-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text-primary);
          font-family: var(--font-mono);
        }
        .profile-stat-label {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          margin-top: 2px;
        }
        .profile-tabs {
          display: flex;
          gap: var(--space-1);
          background: var(--color-bg-tertiary);
          padding: 4px;
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
        }
        .profile-tab {
          flex: 1;
          padding: var(--space-2) var(--space-4);
          border: none;
          background: none;
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
          font-family: var(--font-sans);
        }
        .profile-tab:hover {
          color: var(--color-text-primary);
        }
        .profile-tab.active {
          background: var(--color-bg-secondary);
          color: var(--color-text-primary);
          box-shadow: var(--shadow-sm);
        }
        .tab-content {
          min-height: 300px;
        }
        .skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }
        .skill-tag {
          padding: 4px 12px;
          background: var(--color-primary-subtle);
          color: var(--color-primary-text);
          border-radius: var(--radius-full);
          font-size: 0.8125rem;
          font-weight: 500;
        }
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .activity-item {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-4) 0;
          border-bottom: 1px solid var(--color-border);
          position: relative;
        }
        .activity-item:last-child {
          border-bottom: none;
        }
        .activity-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--color-primary);
          margin-top: 6px;
          flex-shrink: 0;
        }
        .activity-content {
          flex: 1;
        }
        .activity-action {
          font-size: 0.9375rem;
          color: var(--color-text-primary);
          margin-bottom: 2px;
        }
        .activity-time {
          font-size: 0.8125rem;
          color: var(--color-text-muted);
        }

        @media (max-width: 1024px) {
          .profile-layout {
            grid-template-columns: 260px 1fr;
          }
        }
        @media (max-width: 768px) {
          .profile-layout {
            grid-template-columns: 1fr;
          }
          .profile-sidebar {
            position: static;
          }
        }
      `}</style>
    </div>
  )
}
