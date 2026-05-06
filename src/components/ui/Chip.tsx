type ChipVariant = 'default' | 'solid' | 'lime' | 'cream' | 'ghost-light'

const variantClasses: Record<ChipVariant, string> = {
  default: 'bg-white border border-line text-ink',
  solid: 'bg-ink text-white border-ink',
  lime: 'bg-lime border-transparent text-ink',
  cream: 'bg-cream border-transparent text-ink',
  'ghost-light': 'bg-white/10 border border-white/[0.18] text-white',
}

interface ChipProps {
  children: React.ReactNode
  variant?: ChipVariant
  className?: string
}

export default function Chip({ children, variant = 'default', className = '' }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-pill px-4 py-2.5 text-[13px] font-semibold ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
