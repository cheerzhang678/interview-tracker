import { useState } from 'react'
import { useStore } from '../store/useInterviewStore'
import { formatDate, weekdayCN, daySince, todayISO } from '../lib/date'

export function Header() {
  const { settings, setStartDate } = useStore()
  const [editing, setEditing] = useState(false)
  const today = todayISO()
  const n = daySince(settings.startDate, today)

  return (
    <header className="border-b border-border pb-6 mb-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight">
            <span className="text-accent mr-2">¶</span>
            面试记录表<span className="text-accent">.</span>
          </h1>
          <p className="text-accent-soft mt-2 text-sm">每一次面试都是一次免费的市场调研。</p>
        </div>
        <div className="text-sm text-ink-muted flex items-center gap-2 pt-2">
          <span>{formatDate(today)}</span>
          <span>·</span>
          <span>{weekdayCN(today)}</span>
          <span>·</span>
          {editing ? (
            <input
              type="date"
              autoFocus
              value={settings.startDate}
              onChange={(e) => setStartDate(e.target.value)}
              onBlur={() => setEditing(false)}
              className="bg-surface border border-border rounded px-2 py-0.5 text-xs"
            />
          ) : (
            <button
              className="hover:text-accent transition"
              onClick={() => setEditing(true)}
              title={`起算日 ${settings.startDate}，点击修改`}
            >
              第 {n} 天
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
