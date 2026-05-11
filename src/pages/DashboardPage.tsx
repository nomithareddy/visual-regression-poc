import { useState } from 'react'
import {
  Users,
  ShoppingCart,
  DollarSign,
  Activity,
  Plus,
  Download,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import DataTable, { Column } from '../components/DataTable'
import Modal from '../components/Modal'

// ── Mock Data ──────────────────────────────────────────────────

interface Order {
  id: string
  customer: string
  email: string
  product: string
  amount: number
  status: 'completed' | 'pending' | 'cancelled'
  date: string
}

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', customer: 'Sarah Chen', email: 'sarah@example.com', product: 'Pro Plan', amount: 99, status: 'completed', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'Marcus Lee', email: 'marcus@example.com', product: 'Enterprise', amount: 299, status: 'pending', date: '2024-01-16' },
  { id: 'ORD-003', customer: 'Priya Sharma', email: 'priya@example.com', product: 'Starter', amount: 29, status: 'completed', date: '2024-01-17' },
  { id: 'ORD-004', customer: 'James Wilson', email: 'james@example.com', product: 'Pro Plan', amount: 99, status: 'cancelled', date: '2024-01-18' },
  { id: 'ORD-005', customer: 'Elena Kowalski', email: 'elena@example.com', product: 'Enterprise', amount: 299, status: 'completed', date: '2024-01-19' },
  { id: 'ORD-006', customer: 'David Kim', email: 'david@example.com', product: 'Pro Plan', amount: 99, status: 'pending', date: '2024-01-20' },
  { id: 'ORD-007', customer: 'Ana Rodrigues', email: 'ana@example.com', product: 'Starter', amount: 29, status: 'completed', date: '2024-01-21' },
]

const STATUS_CONFIG = {
  completed: { label: 'Completed', icon: CheckCircle, className: 'badge-success' },
  pending: { label: 'Pending', icon: Clock, className: 'badge-warning' },
  cancelled: { label: 'Cancelled', icon: XCircle, className: 'badge-danger' },
}

// ── Main Component ─────────────────────────────────────────────

export default function DashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const columns: Column<Order>[] = [
    { key: 'id', label: 'Order ID', sortable: true, width: '110px' },
    {
      key: 'customer',
      label: 'Customer',
      sortable: true,
      render: (value, row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{String(value)}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    { key: 'product', label: 'Product', sortable: true },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (value) => (
        <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)' }}>
          ${Number(value).toFixed(2)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const cfg = STATUS_CONFIG[value as Order['status']]
        return (
          <span className={`badge ${cfg.className}`}>
            {cfg.label}
          </span>
        )
      },
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (value) => (
        <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
          {String(value)}
        </span>
      ),
    },
    {
      key: 'id',
      label: 'Actions',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className="btn btn-ghost"
            style={{ padding: '6px' }}
            onClick={() => { setSelectedOrder(row); setModalOpen(true) }}
            aria-label="View order"
            data-testid="open-modal-btn"
          >
            <Eye size={15} />
          </button>
          <button
            className="btn btn-ghost"
            style={{ padding: '6px', color: 'var(--color-danger)' }}
            aria-label="Delete order"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="app-layout" data-testid="dashboard">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      <div className="main-content">
        <Navbar />

        <main className="page-content">
          {/* Page header */}
          <div className="dashboard-header">
            <div>
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Welcome back! Here's what's happening.</p>
            </div>
            <div className="dashboard-actions">
              <button className="btn btn-secondary">
                <Download size={16} />
                <span>Export</span>
              </button>
              <button className="btn btn-primary">
                <Plus size={16} />
                <span>New Order</span>
              </button>
            </div>
          </div>

          {/* Stats grid */}
          <div className="stats-grid" data-testid="stats-grid">
            <StatCard
              title="Total Revenue"
              value="$48,295"
              change={12.5}
              changeLabel="vs last month"
              icon={<DollarSign size={22} />}
              color="green"
            />
            <StatCard
              title="Active Users"
              value="3,842"
              change={8.2}
              changeLabel="vs last month"
              icon={<Users size={22} />}
              color="blue"
            />
            <StatCard
              title="Total Orders"
              value="1,247"
              change={-3.1}
              changeLabel="vs last month"
              icon={<ShoppingCart size={22} />}
              color="orange"
            />
            <StatCard
              title="Uptime"
              value="99.98%"
              change={0.02}
              changeLabel="this month"
              icon={<Activity size={22} />}
              color="purple"
            />
          </div>

          {/* Orders table */}
          <section className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Recent Orders</h2>
                <p className="section-subtitle">Showing {MOCK_ORDERS.length} most recent orders</p>
              </div>
            </div>

            <DataTable
              columns={columns}
              data={MOCK_ORDERS}
              emptyMessage="No orders found"
            />
          </section>

          {/* Activity section */}
          <section className="section">
            <div className="section-header">
              <h2 className="section-title">Quick Stats</h2>
            </div>
            <div className="quick-stats-grid">
              {[
                { label: 'Conversion Rate', value: '3.24%', trend: '↑ 0.4%' },
                { label: 'Avg Order Value', value: '$127.50', trend: '↑ $8.20' },
                { label: 'Churn Rate', value: '1.8%', trend: '↓ 0.2%' },
                { label: 'NPS Score', value: '72', trend: '↑ 4pts' },
              ].map((item) => (
                <div key={item.label} className="quick-stat-item card">
                  <div className="quick-stat-label">{item.label}</div>
                  <div className="quick-stat-value">{item.value}</div>
                  <div className="quick-stat-trend">{item.trend}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Order detail modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedOrder(null) }}
        title="Order Details"
        size="md"
      >
        {selectedOrder && (
          <div className="order-detail">
            <div className="order-detail-row">
              <span>Order ID</span>
              <code>{selectedOrder.id}</code>
            </div>
            <div className="order-detail-row">
              <span>Customer</span>
              <strong>{selectedOrder.customer}</strong>
            </div>
            <div className="order-detail-row">
              <span>Email</span>
              <span>{selectedOrder.email}</span>
            </div>
            <div className="order-detail-row">
              <span>Product</span>
              <span>{selectedOrder.product}</span>
            </div>
            <div className="order-detail-row">
              <span>Amount</span>
              <strong style={{ color: 'var(--color-success)', fontFamily: 'var(--font-mono)' }}>
                ${selectedOrder.amount.toFixed(2)}
              </strong>
            </div>
            <div className="order-detail-row">
              <span>Status</span>
              <span className={`badge ${STATUS_CONFIG[selectedOrder.status].className}`}>
                {STATUS_CONFIG[selectedOrder.status].label}
              </span>
            </div>
            <div className="order-detail-row">
              <span>Date</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
                {selectedOrder.date}
              </span>
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>
                Close
              </button>
              <button className="btn btn-primary">
                Process Order
              </button>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        .dashboard-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-4);
          margin-bottom: var(--space-8);
          flex-wrap: wrap;
        }
        .page-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: var(--space-1);
        }
        .page-subtitle {
          color: var(--color-text-secondary);
          font-size: 0.9375rem;
        }
        .dashboard-actions {
          display: flex;
          gap: var(--space-3);
          flex-shrink: 0;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
          margin-bottom: var(--space-8);
        }
        .section {
          margin-bottom: var(--space-8);
        }
        .section-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        .section-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
        }
        .section-subtitle {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          margin-top: var(--space-1);
        }
        .quick-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-4);
        }
        .quick-stat-item {
          text-align: center;
        }
        .quick-stat-label {
          font-size: 0.8125rem;
          color: var(--color-text-muted);
          margin-bottom: var(--space-2);
        }
        .quick-stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-text-primary);
          font-family: var(--font-mono);
          margin-bottom: var(--space-1);
        }
        .quick-stat-trend {
          font-size: 0.8125rem;
          color: var(--color-success);
          font-weight: 500;
        }
        .order-detail {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .order-detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: var(--space-3);
          border-bottom: 1px solid var(--color-border);
          font-size: 0.9375rem;
        }
        .order-detail-row:last-of-type {
          border-bottom: none;
        }
        .order-detail-row > span:first-child {
          color: var(--color-text-secondary);
          font-weight: 500;
        }
        .modal-actions {
          display: flex;
          gap: var(--space-3);
          justify-content: flex-end;
          padding-top: var(--space-4);
          border-top: 1px solid var(--color-border);
          margin-top: var(--space-2);
        }

        @media (max-width: 1024px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .quick-stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .stats-grid { grid-template-columns: 1fr; }
          .quick-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .dashboard-header { flex-direction: column; }
          .dashboard-actions { width: 100%; }
        }
      `}</style>
    </div>
  )
}
