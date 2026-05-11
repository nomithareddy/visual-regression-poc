import { ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: ReactNode
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red'
}

const COLOR_MAP = {
  blue: { bg: '#eff6ff', icon: '#3b82f6', border: '#bfdbfe' },
  green: { bg: '#ecfdf5', icon: '#10b981', border: '#a7f3d0' },
  purple: { bg: '#f5f3ff', icon: '#8b5cf6', border: '#ddd6fe' },
  orange: { bg: '#fff7ed', icon: '#f97316', border: '#fed7aa' },
  red: { bg: '#fef2f2', icon: '#ef4444', border: '#fecaca' },
}

const COLOR_MAP_DARK = {
  blue: { bg: '#0c1a33', icon: '#60a5fa', border: '#1e3a5f' },
  green: { bg: '#022c22', icon: '#34d399', border: '#064e3b' },
  purple: { bg: '#1a0a33', icon: '#a78bfa', border: '#3b1f6b' },
  orange: { bg: '#1c0c04', icon: '#fb923c', border: '#431407' },
  red: { bg: '#1c0606', icon: '#f87171', border: '#450a0a' },
}

export default function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  color = 'blue',
}: StatCardProps) {
  const isPositive = change !== undefined && change >= 0
  const colors = COLOR_MAP[color]
  const colorsDark = COLOR_MAP_DARK[color]

  return (
    <div className="stat-card" data-testid="stat-card">
      <div className="stat-card-header">
        <div className="stat-icon-wrapper">
          {icon}
        </div>
        {change !== undefined && (
          <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
      {changeLabel && (
        <div className="stat-change-label">{changeLabel}</div>
      )}

      <style>{`
        .stat-card {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          transition: transform var(--transition-base), box-shadow var(--transition-base);
        }
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        .stat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-2);
        }
        .stat-icon-wrapper {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: ${colors.bg};
          color: ${colors.icon};
          border: 1px solid ${colors.border};
        }
        [data-theme='dark'] .stat-icon-wrapper {
          background: ${colorsDark.bg};
          color: ${colorsDark.icon};
          border-color: ${colorsDark.border};
        }
        .stat-change {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: var(--radius-full);
        }
        .stat-change.positive {
          background: var(--color-success-subtle);
          color: var(--color-success);
        }
        .stat-change.negative {
          background: var(--color-danger-subtle);
          color: var(--color-danger);
        }
        .stat-value {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--color-text-primary);
          line-height: 1;
        }
        .stat-title {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .stat-change-label {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  )
}
