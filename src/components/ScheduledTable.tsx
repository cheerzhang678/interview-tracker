import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Download, Plus, Upload, CloudUpload, Search } from 'lucide-react'
import { useStore } from '../store/useInterviewStore'
import type { Interview, InterviewStatus } from '../types'
import { formatDateShort, weekdayCN } from '../lib/date'
import { StatusBadge } from './ui/StatusBadge'
import { Pill } from './ui/Pill'
import { InterviewDialog } from './InterviewDialog'
import { exportJSON, importJSONFile } from '../lib/importExport'
import { pushToCloud, pullFromCloud } from '../lib/sync'
import { isCloudConfigured } from '../lib/supabase'

type FilterKey = 'all' | InterviewStatus

const TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '进行中' },
  { key: 'passed', label: '已过' },
  { key: 'offer', label: 'Offer' },
  { key: 'dropped', label: '已挂' }
]

export interface ScheduledTableHandle {
  setFilter: (f: FilterKey) => void
  openCreate: () => void
}

export const ScheduledTable = forwardRef<ScheduledTableHandle>((_props, ref) => {
  const rows = useStore((s) => s.interviews)
  const settings = useStore((s) => s.settings)
  const addInterview = useStore((s) => s.addInterview)
  const updateInterview = useStore((s) => s.updateInterview)
  const deleteInterview = useStore((s) => s.deleteInterview)
  const replaceAll = useStore((s) => s.replaceAll)
  const setIntention = useStore((s) => s.setIntention)
  const setStartDate = useStore((s) => s.setStartDate)

  const [filter, setFilter] = useState<FilterKey>('all')
  const [query, setQuery] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Interview | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => ({
    setFilter: (f) => setFilter(f),
    openCreate: () => { setEditing(undefined); setDialogOpen(true) }
  }))

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows
      .filter((r) => (filter === 'all' ? true : r.status === filter))
      .filter((r) =>
        q === ''
          ? true
          : r.company.toLowerCase().includes(q) || r.position.toLowerCase().includes(q)
      )
      .sort((a, b) => (b.date + b.startTime).localeCompare(a.date + a.startTime))
  }, [rows, filter, query])

  function openEdit(it: Interview) {
    setEditing(it)
    setDialogOpen(true)
  }

  function handleSave(data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>) {
    if (editing) updateInterview(editing.id, data)
    else addInterview(data)
    setDialogOpen(false)
  }

  function handleDelete() {
    if (!editing) return
    if (!confirm(`确定删除这条面试记录吗？\n${editing.company} · ${editing.position}`)) return
    deleteInterview(editing.id)
    setDialogOpen(false)
  }

  function handleExport() {
    exportJSON(rows, settings)
  }

  async function handleImport(file: File) {
    try {
      const data = await importJSONFile(file)
      if (!confirm(`导入 ${data.interviews.length} 条记录？这将覆盖当前所有数据。`)) return
      replaceAll(data.interviews)
      if (data.settings) {
        if (typeof data.settings.intention === 'string') setIntention(data.settings.intention)
        if (typeof data.settings.startDate === 'string') setStartDate(data.settings.startDate)
      }
      alert('导入完成')
    } catch (e) {
      alert('导入失败：' + (e as Error).message)
    }
  }

  async function handleSyncCloud() {
    if (!isCloudConfigured()) {
      alert('未配置云端：请在 interview-tracker/.env.local 里填写\nVITE_SUPABASE_URL\nVITE_SUPABASE_ANON_KEY')
      return
    }
    setBusy(true)
    try {
      await pushToCloud(rows, settings)
      const remote = await pullFromCloud()
      // remote-wins on ties by upsert; refresh local view with cloud shape
      replaceAll(remote.rows)
      if (typeof remote.settings.intention === 'string') setIntention(remote.settings.intention)
      if (typeof remote.settings.startDate === 'string') setStartDate(remote.settings.startDate)
      alert('已同步到云端')
    } catch (e) {
      alert('同步失败：' + (e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="scheduled-table" className="mt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-3xl">已排期面试</h2>
        <button className="text-accent text-sm hover:underline">收起进度</button>
      </div>

      <div className="flex items-center gap-3 flex-wrap mb-4">
        <button
          onClick={() => { setEditing(undefined); setDialogOpen(true) }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-surface text-sm"
        >
          <Plus size={14} /> 新增面试
        </button>
        <ToolBtn onClick={handleExport}><Download size={14} /> 导出</ToolBtn>
        <ToolBtn onClick={() => fileRef.current?.click()}>
          <Upload size={14} /> 导入
        </ToolBtn>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) handleImport(f)
            e.target.value = ''
          }}
        />
        <ToolBtn onClick={handleSyncCloud} disabled={busy}>
          <CloudUpload size={14} /> {busy ? '同步中…' : '同步到云'}
        </ToolBtn>

        <div className="flex items-center gap-2 flex-1 min-w-[220px] max-w-md bg-surface border border-border rounded-full px-4 py-1.5">
          <Search size={14} className="text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索公司、岗位…"
            className="bg-transparent outline-none text-sm flex-1"
          />
        </div>

        <div className="flex items-center gap-1 ml-auto bg-surface rounded-full p-1 border border-border">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`px-3 py-1 rounded-full text-xs transition ${
                filter === t.key ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-border rounded-2xl overflow-hidden bg-surface">
        <div className="grid grid-cols-[110px_140px_1fr_100px_100px_110px] items-center px-6 py-3 bg-surface-2 text-ink-muted text-xs">
          <div>日期</div>
          <div>时间</div>
          <div>公司 · 岗位</div>
          <div>轮次</div>
          <div>形式</div>
          <div>状态</div>
        </div>
        {filtered.length === 0 ? (
          <div className="px-6 py-10 text-center text-ink-muted text-sm italic">
            {rows.length === 0 ? '还没有任何面试记录，点「+ 新增面试」开始' : '没有符合筛选条件的记录'}
          </div>
        ) : (
          <ul>
            {filtered.map((it) => (
              <li
                key={it.id}
                onClick={() => openEdit(it)}
                className="grid grid-cols-[110px_140px_1fr_100px_100px_110px] items-center px-6 py-4 border-t border-border cursor-pointer hover:bg-surface-2 text-sm"
              >
                <div>
                  <div className="tabular-nums">{formatDateShort(it.date)}</div>
                  <div className="text-ink-muted text-xs">{weekdayCN(it.date)}</div>
                </div>
                <div className="tabular-nums">
                  {it.startTime}{it.endTime ? `–${it.endTime}` : '—'}
                </div>
                <div className="min-w-0 pr-4">
                  <div className="truncate font-medium">{it.company}</div>
                  <div className="truncate text-ink-muted text-xs">{it.position}</div>
                </div>
                <div><Pill>{it.round}</Pill></div>
                <div className="text-ink-muted">{it.mode}</div>
                <div><StatusBadge status={it.status} /></div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <InterviewDialog
        open={dialogOpen}
        initial={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        onDelete={editing ? handleDelete : undefined}
      />
    </section>
  )
})

ScheduledTable.displayName = 'ScheduledTable'

function ToolBtn({
  children,
  onClick,
  disabled
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border text-sm hover:bg-surface-2 disabled:opacity-50"
    >
      {children}
    </button>
  )
}
