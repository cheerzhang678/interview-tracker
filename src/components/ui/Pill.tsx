export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-surface-2 text-ink text-xs">
      {children}
    </span>
  )
}
