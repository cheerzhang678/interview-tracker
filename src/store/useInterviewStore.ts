import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppSettings, Interview } from '../types'
import { todayISO } from '../lib/date'

interface Store {
  interviews: Interview[]
  settings: AppSettings

  addInterview: (i: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>) => string
  updateInterview: (id: string, patch: Partial<Interview>) => void
  deleteInterview: (id: string) => void
  replaceAll: (rows: Interview[]) => void

  setIntention: (text: string) => void
  setStartDate: (iso: string) => void
}

function uid(): string {
  return crypto?.randomUUID?.() ?? `id_${Math.random().toString(36).slice(2)}_${Date.now()}`
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      interviews: [],
      settings: { intention: '', startDate: todayISO() },

      addInterview: (i) => {
        const id = uid()
        const now = Date.now()
        set((s) => ({
          interviews: [...s.interviews, { ...i, id, createdAt: now, updatedAt: now }]
        }))
        return id
      },

      updateInterview: (id, patch) =>
        set((s) => ({
          interviews: s.interviews.map((it) =>
            it.id === id ? { ...it, ...patch, updatedAt: Date.now() } : it
          )
        })),

      deleteInterview: (id) =>
        set((s) => ({ interviews: s.interviews.filter((it) => it.id !== id) })),

      replaceAll: (rows) => set(() => ({ interviews: rows })),

      setIntention: (intention) => set((s) => ({ settings: { ...s.settings, intention } })),
      setStartDate: (startDate) => set((s) => ({ settings: { ...s.settings, startDate } }))
    }),
    { name: 'interview-tracker:v1' }
  )
)
