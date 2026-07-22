import type { Interview } from '../types'
import { inNextDays } from '../lib/date'

/** 未来 7 天内、状态为待回复的面试，按 date/startTime 升序 */
export function upcomingInterviews(rows: Interview[]): Interview[] {
  return rows
    .filter((r) => r.status === 'pending' && inNextDays(r.date, 7))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))
}

/** 漏斗计数（按公司+岗位去重） */
export interface FunnelCounts {
  applied: number
  interviewing: number
  finalPassed: number
  offer: number
}

export function funnelCounts(rows: Interview[]): FunnelCounts {
  const key = (r: Interview) => `${r.company}::${r.position}`
  const byJob = new Map<string, Interview[]>()
  for (const r of rows) {
    const k = key(r)
    if (!byJob.has(k)) byJob.set(k, [])
    byJob.get(k)!.push(r)
  }

  let applied = 0
  let interviewing = 0
  let finalPassed = 0
  let offer = 0

  for (const list of byJob.values()) {
    applied += 1
    if (list.some((r) => r.status !== 'dropped')) interviewing += 1
    if (
      list.some(
        (r) => (r.round === '终面' || r.round === 'HR面') && r.status === 'passed'
      )
    ) finalPassed += 1
    if (list.some((r) => r.status === 'offer')) offer += 1
  }

  return { applied, interviewing, finalPassed, offer }
}
