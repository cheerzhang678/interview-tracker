import type { AppSettings, Interview } from '../types'
import { supabase } from './supabase'

interface CloudRow {
  id: string
  date: string
  start_time: string
  end_time: string | null
  company: string
  position: string
  round: string
  mode: string
  status: string
  notes: string | null
  created_at?: string
  updated_at?: string
}

function toCloud(i: Interview): CloudRow {
  return {
    id: i.id,
    date: i.date,
    start_time: i.startTime,
    end_time: i.endTime ?? null,
    company: i.company,
    position: i.position,
    round: i.round,
    mode: i.mode,
    status: i.status,
    notes: i.notes ?? null
  }
}

function fromCloud(r: CloudRow): Interview {
  return {
    id: r.id,
    date: r.date,
    startTime: r.start_time,
    endTime: r.end_time ?? undefined,
    company: r.company,
    position: r.position,
    round: r.round as Interview['round'],
    mode: r.mode as Interview['mode'],
    status: r.status as Interview['status'],
    notes: r.notes ?? undefined,
    createdAt: r.created_at ? new Date(r.created_at).getTime() : Date.now(),
    updatedAt: r.updated_at ? new Date(r.updated_at).getTime() : Date.now()
  }
}

export async function pushToCloud(rows: Interview[], settings: AppSettings): Promise<void> {
  if (!supabase) throw new Error('未配置云端：请在 .env.local 里填 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY')
  const payload = rows.map(toCloud)
  const { error: e1 } = await supabase.from('interviews').upsert(payload, { onConflict: 'id' })
  if (e1) throw e1
  const { error: e2 } = await supabase
    .from('settings')
    .upsert({ id: 'default', intention: settings.intention, start_date: settings.startDate }, { onConflict: 'id' })
  if (e2) throw e2
}

export async function pullFromCloud(): Promise<{ rows: Interview[]; settings: Partial<AppSettings> }> {
  if (!supabase) throw new Error('未配置云端')
  const { data: rows, error } = await supabase.from('interviews').select('*')
  if (error) throw error
  const { data: s } = await supabase.from('settings').select('*').eq('id', 'default').maybeSingle()
  return {
    rows: (rows ?? []).map(fromCloud),
    settings: s ? { intention: s.intention ?? '', startDate: s.start_date ?? undefined } : {}
  }
}
