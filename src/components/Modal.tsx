import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export default function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      data-testid="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={dialogRef}
        className={`modal modal-${size}`}
        data-testid="modal"
      >
        {/* Header */}
        <div className="modal-header">
          <h3 id="modal-title" className="modal-title">{title}</h3>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            data-testid="modal-close-btn"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {children}
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: var(--z-modal);
          padding: var(--space-4);
        }
        [data-theme='dark'] .modal-overlay {
          background: rgba(0, 0, 0, 0.7);
        }
        .modal {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          width: 100%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .modal-sm { max-width: 420px; }
        .modal-md { max-width: 560px; }
        .modal-lg { max-width: 760px; }
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-5) var(--space-6);
          border-bottom: 1px solid var(--color-border);
        }
        .modal-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
        }
        .modal-close-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-text-muted);
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }
        .modal-close-btn:hover {
          background: var(--color-bg-hover);
          color: var(--color-text-primary);
        }
        .modal-body {
          padding: var(--space-6);
          overflow-y: auto;
        }
        @media (max-width: 480px) {
          .modal {
            border-radius: var(--radius-lg) var(--radius-lg) 0 0;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            max-height: 85vh;
            max-width: 100%;
          }
          .modal-overlay {
            align-items: flex-end;
            padding: 0;
          }
        }
      `}</style>
    </div>
  )
}
