import { useRef } from 'react'
import { Header } from './components/Header'
import { ScheduleSection } from './components/ScheduleSection'
import { FunnelSection } from './components/FunnelSection'
import { IntentionSection } from './components/IntentionSection'
import { ScheduledTable, type ScheduledTableHandle } from './components/ScheduledTable'

export default function App() {
  const tableRef = useRef<ScheduledTableHandle>(null)

  function scrollToTable(filter?: 'all' | 'pending' | 'passed' | 'offer' | 'dropped') {
    if (filter) tableRef.current?.setFilter(filter)
    document.getElementById('scheduled-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="max-w-6xl mx-auto px-8 md:px-14 py-10">
        <Header />
        <ScheduleSection onJumpToTable={() => scrollToTable('all')} />
        <FunnelSection onFilter={(k) => scrollToTable(k)} />
        <IntentionSection />
        <ScheduledTable ref={tableRef} />
        <footer className="mt-16 py-8 text-center text-ink-muted text-xs">
          数据默认保存在浏览器本地。想跨设备使用，配置 Supabase 后点「同步到云」。
        </footer>
      </div>
    </div>
  )
}
