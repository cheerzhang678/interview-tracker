import { ChevronRight } from 'lucide-react'
import { useStore } from '../store/useInterviewStore'
import { funnelCounts } from '../store/selectors'

interface FunnelSectionProps {
  onFilter: (statusOrKey: 'all' | 'pending' | 'passed' | 'offer') => void
}

export function FunnelSection({ onFilter }: FunnelSectionProps) {
  const rows = useStore((s) => s.interviews)
  const c = funnelCounts(rows)

  const stages: { label: string; count: number; onClick: () => void }[] = [
    { label: '已投递', count: c.applied, onClick: () => onFilter('all') },
    { label: '进入面试', count: c.interviewing, onClick: () => onFilter('pending') },
    { label: '终面/HR面已过', count: c.finalPassed, onClick: () => onFilter('passed') },
    { label: 'Offer', count: c.offer, onClick: () => onFilter('offer') }
  ]

  return (
    <section className="grid grid-cols-[80px_1fr] gap-6 mb-8">
      <div className="text-ink-muted text-sm pt-4">漏斗</div>
      <div className="border border-border rounded-2xl bg-surface px-6 py-6">
        <h2 className="font-serif text-2xl mb-6">求职漏斗</h2>
        <div className="flex items-stretch gap-3 flex-wrap">
          {stages.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3 flex-1 min-w-[160px]">
              <button
                onClick={s.onClick}
                className="flex-1 bg-surface-2 hover:bg-[var(--border)] transition rounded-xl px-5 py-4 text-left"
              >
                <div className="text-2xl font-semibold tabular-nums">{s.count}</div>
                <div className="text-sm text-ink-muted mt-1">{s.label}</div>
              </button>
              {i < stages.length - 1 && (
                <ChevronRight size={18} className="text-ink-muted shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
