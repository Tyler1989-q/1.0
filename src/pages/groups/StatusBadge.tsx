interface StatusBadgeProps {
  status: string
  color: string
}

export default function StatusBadge({ status, color }: StatusBadgeProps) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded-full font-inter text-[11px] font-medium"
      style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
    >
      {status}
    </span>
  )
}
