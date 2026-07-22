import { useStore } from '../store/useInterviewStore'
import { upcomingInterviews } from '../store/selectors'
import { formatDateShort, weekdayCN } from '../lib/date'
import { Pill } from './ui/Pill'

interface ScheduleSectionProps {
  onJumpToTable: () => void
}

export function ScheduleSection({ onJumpToTable }: ScheduleSectionProps) {
  const rows = useStore((s) => s.interviews)
  const upcoming = upcomingInterviews(rows)

  return (
    <SectionRow label="日程">
      <div className="border border-border rounded-2xl bg-surface px-6 py-8 min-h-[110px]">
        {upcoming.length === 0 ? (
          <p className="text-center text-ink-muted italic text-sm">
            未来 7 天没有排期的面试 · 去{' '}
            <button className="text-accent hover:underline" onClick={onJumpToTable}>
              「已排期面试」
            </button>{' '}
            新增
          </p>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((it) => (
              <li key={it.id} className="flex items-center gap-4 text-sm">
                <div className="w-20 text-ink-muted">
                  {formatDateShort(it.date)} · {weekdayCN(it.date)}
                </div>
                <div className="w-24 tabular-nums">
                  {it.startTime}
                  {it.endTime ? `–${it.endTime}` : '—'}
                </div>
                <div className="flex-1">
                  <span className="font-medium">{it.company}</span>
                  <span className="text-ink-muted"> · {it.position}</span>
                </div>
                <Pill>{it.round}</Pill>
                <Pill>{it.mode}</Pill>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SectionRow>
  )
}

function SectionRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[80px_1fr] gap-6 mb-8">
      <div className="text-ink-muted text-sm pt-4">{label}</div>
      <div>{children}</div>
    </section>
  )
}
