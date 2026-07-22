import type { InterviewStatus } from '../../types'
import { STATUS_LABEL } from '../../types'

const STYLE: Record<InterviewStatus, string> = {
  pending: 'bg-[var(--pill-warn-bg)] text-[var(--pill-warn-fg)]',
  passed: 'bg-[var(--pill-pass-bg)] text-[var(--pill-pass-fg)]',
  offer: 'bg-[var(--pill-offer-bg)] text-[var(--pill-offer-fg)]',
  dropped: 'bg-[var(--pill-drop-bg)] text-[var(--pill-drop-fg)]'
}

export function StatusBadge({ status }: { status: InterviewStatus }) {
  return (
    <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs ${STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  )
}
