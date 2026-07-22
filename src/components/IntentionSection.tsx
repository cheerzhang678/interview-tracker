import { useState } from 'react'
import { useStore } from '../store/useInterviewStore'

export function IntentionSection() {
  const { settings, setIntention } = useStore()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(settings.intention)

  function save() {
    setIntention(draft)
    setEditing(false)
  }

  function startEdit() {
    setDraft(settings.intention)
    setEditing(true)
  }

  return (
    <section className="grid grid-cols-[80px_1fr] gap-6 mb-12">
      <div className="text-ink-muted text-sm pt-4">坐标</div>
      <div className="border border-border rounded-2xl bg-surface px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl">求职意向</h2>
          {editing ? (
            <div className="flex gap-3 text-sm">
              <button className="text-ink-muted hover:text-ink" onClick={() => setEditing(false)}>
                取消
              </button>
              <button className="text-accent hover:underline" onClick={save}>
                保存
              </button>
            </div>
          ) : (
            <button className="text-accent hover:underline text-sm" onClick={startEdit}>
              编辑
            </button>
          )}
        </div>

        {editing ? (
          <textarea
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="w-full min-h-[140px] bg-surface-2 border border-border rounded-xl px-4 py-3 outline-none focus:border-accent resize-y"
            placeholder="写下你想要的岗位类型、行业、地点、薪资区间、公司规模、Deal breaker……"
          />
        ) : settings.intention.trim() === '' ? (
          <p className="text-ink-muted italic text-sm">
            还没有填写求职意向，点右上角「编辑」开始写
          </p>
        ) : (
          <p className="whitespace-pre-wrap text-ink leading-relaxed text-sm">
            {settings.intention}
          </p>
        )}
      </div>
    </section>
  )
}
