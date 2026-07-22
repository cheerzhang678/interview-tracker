import { useEffect, useState } from 'react'
import { Dialog } from './ui/Dialog'
import type { Interview, InterviewMode, InterviewRound, InterviewStatus } from '../types'
import { MODES, ROUNDS, STATUSES, STATUS_LABEL } from '../types'
import { todayISO } from '../lib/date'

interface DialogInterview {
  open: boolean
  initial?: Interview
  onClose: () => void
  onSave: (data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>) => void
  onDelete?: () => void
}

const empty = (): Omit<Interview, 'id' | 'createdAt' | 'updatedAt'> => ({
  date: todayISO(),
  startTime: '10:00',
  endTime: '',
  company: '',
  position: '',
  round: '一面' as InterviewRound,
  mode: '线上' as InterviewMode,
  status: 'pending' as InterviewStatus,
  notes: ''
})

export function InterviewDialog({ open, initial, onClose, onSave, onDelete }: DialogInterview) {
  const [form, setForm] = useState(empty())

  useEffect(() => {
    if (!open) return
    if (initial) {
      const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = initial
      void _id; void _c; void _u
      setForm({ ...empty(), ...rest })
    } else {
      setForm(empty())
    }
  }, [open, initial])

  const canSave = form.company.trim() !== '' && form.position.trim() !== ''

  function handleSave() {
    if (!canSave) return
    onSave({
      ...form,
      company: form.company.trim(),
      position: form.position.trim(),
      endTime: form.endTime?.trim() || undefined,
      notes: form.notes?.trim() || undefined
    })
  }

  return (
    <Dialog
      open={open}
      title={initial ? '编辑面试' : '新增面试'}
      onClose={onClose}
      footer={
        <div className="flex items-center justify-between">
          <div>
            {initial && onDelete && (
              <button
                className="text-sm text-[color:var(--pill-offer-fg)] hover:underline"
                onClick={onDelete}
              >
                删除
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <button
              className="px-4 py-1.5 rounded-full bg-surface-2 hover:bg-border text-sm"
              onClick={onClose}
            >
              取消
            </button>
            <button
              disabled={!canSave}
              className="px-4 py-1.5 rounded-full bg-ink text-surface text-sm disabled:opacity-40"
              onClick={handleSave}
            >
              保存
            </button>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-4 text-sm">
        <Field label="公司">
          <input
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="input"
            placeholder="必填"
          />
        </Field>
        <Field label="岗位">
          <input
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
            className="input"
            placeholder="必填"
          />
        </Field>
        <Field label="日期">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="时间">
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={form.startTime}
              onChange={(e) => setForm({ ...form, startTime: e.target.value })}
              className="input flex-1"
            />
            <span className="text-ink-muted">—</span>
            <input
              type="time"
              value={form.endTime ?? ''}
              onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              className="input flex-1"
              placeholder="可选"
            />
          </div>
        </Field>
        <Field label="轮次">
          <select
            value={form.round}
            onChange={(e) => setForm({ ...form, round: e.target.value as InterviewRound })}
            className="input"
          >
            {ROUNDS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="形式">
          <select
            value={form.mode}
            onChange={(e) => setForm({ ...form, mode: e.target.value as InterviewMode })}
            className="input"
          >
            {MODES.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </Field>
        <Field label="状态" span={2}>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setForm({ ...form, status: s })}
                className={`px-3 py-1 rounded-full text-xs border ${
                  form.status === s
                    ? 'bg-ink text-surface border-ink'
                    : 'bg-surface border-border text-ink-muted hover:text-ink'
                }`}
              >
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
        </Field>
        <Field label="面试总结" span={2}>
          <textarea
            value={form.notes ?? ''}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="input min-h-[140px] resize-y"
            placeholder="面试官问了什么、我答了什么、感受、反思、下一步……"
          />
        </Field>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 8px 12px;
          font-size: 14px;
          outline: none;
          color: var(--ink);
        }
        .input:focus { border-color: var(--accent); }
      `}</style>
    </Dialog>
  )
}

function Field({ label, span, children }: { label: string; span?: 1 | 2; children: React.ReactNode }) {
  return (
    <label className={`flex flex-col gap-1.5 ${span === 2 ? 'col-span-2' : ''}`}>
      <span className="text-ink-muted text-xs">{label}</span>
      {children}
    </label>
  )
}
