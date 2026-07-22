import { useEffect } from 'react'
import { X } from 'lucide-react'

interface DialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
  footer?: React.ReactNode
  widthClass?: string
}

export function Dialog({ open, title, onClose, children, footer, widthClass = 'max-w-2xl' }: DialogProps) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className={`bg-surface border border-border rounded-2xl w-[92vw] ${widthClass} max-h-[86vh] flex flex-col shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-serif text-xl">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-surface-2 text-ink-muted"
            aria-label="关闭"
          >
            <X size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <footer className="px-6 py-4 border-t border-border">{footer}</footer>}
      </div>
    </div>
  )
}
