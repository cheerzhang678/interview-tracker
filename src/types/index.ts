export type InterviewStatus = 'pending' | 'passed' | 'offer' | 'dropped'
export type InterviewRound = '一面' | '二面' | '三面' | '终面' | 'HR面'
export type InterviewMode = '线上' | '线下'

export const STATUS_LABEL: Record<InterviewStatus, string> = {
  pending: '待回复',
  passed: '已过',
  offer: 'Offer',
  dropped: '已挂'
}

export const ROUNDS: InterviewRound[] = ['一面', '二面', '三面', '终面', 'HR面']
export const MODES: InterviewMode[] = ['线上', '线下']
export const STATUSES: InterviewStatus[] = ['pending', 'passed', 'offer', 'dropped']

export interface Interview {
  id: string
  date: string       // YYYY-MM-DD
  startTime: string  // HH:mm
  endTime?: string
  company: string
  position: string
  round: InterviewRound
  mode: InterviewMode
  status: InterviewStatus
  notes?: string
  createdAt: number
  updatedAt: number
}

export interface AppSettings {
  intention: string
  startDate: string  // YYYY-MM-DD — 第 N 天 起算点
}
