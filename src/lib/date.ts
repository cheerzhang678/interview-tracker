const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export function todayISO(): string {
  const d = new Date()
  return toISO(d)
}

export function toISO(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function fromISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

export function formatDate(iso: string): string {
  const d = fromISO(iso)
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
}

export function formatDateShort(iso: string): string {
  const d = fromISO(iso)
  return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
}

export function weekdayCN(iso: string): string {
  return WEEKDAYS[fromISO(iso).getDay()]
}

/** Whole-day diff (target − from), inclusive of the start day → +1 */
export function daySince(from: string, to: string = todayISO()): number {
  const a = fromISO(from).getTime()
  const b = fromISO(to).getTime()
  return Math.floor((b - a) / 86400000) + 1
}

/** ISO dates in [today, today+days) */
export function inNextDays(iso: string, days: number): boolean {
  const t = fromISO(todayISO()).getTime()
  const target = fromISO(iso).getTime()
  return target >= t && target < t + days * 86400000
}
