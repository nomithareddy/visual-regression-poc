import { useState } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

export interface Column<T> {
  key: keyof T
  label: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
  width?: string
}

interface DataTableProps<T extends { id: string | number }> {
  columns: Column<T>[]
  data: T[]
  emptyMessage?: string
}

export default function DataTable<T extends { id: string | number }>({
  columns,
  data,
  emptyMessage = 'No data available',
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0
    const av = a[sortKey]
    const bv = b[sortKey]
    const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
    return sortDir === 'asc' ? cmp : -cmp
  })

  return (
    <div className="table-wrapper" data-testid="data-table">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={{ width: col.width }}
                className={col.sortable ? 'sortable' : ''}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="th-inner">
                  <span>{col.label}</span>
                  {col.sortable && (
                    <span className="sort-icon">
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )
                      ) : (
                        <ChevronsUpDown size={14} className="muted" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-cell">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row) => (
              <tr key={row.id} className="table-row">
                {columns.map((col) => (
                  <td key={String(col.key)}>
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      <style>{`
        .table-wrapper {
          width: 100%;
          overflow-x: auto;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          background: var(--color-bg-secondary);
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.875rem;
        }
        .data-table thead {
          background: var(--color-bg-tertiary);
          border-bottom: 1px solid var(--color-border);
        }
        .data-table th {
          padding: var(--space-3) var(--space-4);
          text-align: left;
          font-weight: 600;
          color: var(--color-text-secondary);
          font-size: 0.8125rem;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .data-table th.sortable {
          cursor: pointer;
          user-select: none;
        }
        .data-table th.sortable:hover {
          color: var(--color-text-primary);
        }
        .th-inner {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .sort-icon {
          display: flex;
          align-items: center;
          color: var(--color-text-muted);
        }
        .sort-icon .muted {
          opacity: 0.5;
        }
        .data-table td {
          padding: var(--space-3) var(--space-4);
          color: var(--color-text-primary);
          border-bottom: 1px solid var(--color-border);
          white-space: nowrap;
        }
        .table-row:last-child td {
          border-bottom: none;
        }
        .table-row:hover td {
          background: var(--color-bg-hover);
        }
        .empty-cell {
          text-align: center;
          color: var(--color-text-muted);
          padding: var(--space-10) !important;
        }
      `}</style>
    </div>
  )
}
