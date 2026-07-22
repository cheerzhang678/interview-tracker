import type { AppSettings, Interview } from '../types'

interface ExportShape {
  version: 1
  exportedAt: string
  interviews: Interview[]
  settings: AppSettings
}

export function exportJSON(interviews: Interview[], settings: AppSettings): void {
  const data: ExportShape = {
    version: 1,
    exportedAt: new Date().toISOString(),
    interviews,
    settings
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `interviews-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function importJSONFile(file: File): Promise<ExportShape> {
  const text = await file.text()
  const parsed = JSON.parse(text)
  if (!parsed || !Array.isArray(parsed.interviews)) {
    throw new Error('无效的 JSON 格式：需要包含 interviews 数组')
  }
  return parsed as ExportShape
}
