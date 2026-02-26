interface ArchetypeTagProps {
  label: string
  color?: string
}

export function ArchetypeTag({ label, color = '#00b09b' }: ArchetypeTagProps) {
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
      style={{
        backgroundColor: `${color}18`,
        color: color,
        border: `1px solid ${color}30`,
      }}
    >
      {label}
    </span>
  )
}
