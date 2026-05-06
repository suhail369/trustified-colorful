import type { BadgeVariant } from '@/types'

const variantClasses: Record<BadgeVariant, string> = {
  pass: 'bg-pass text-white',
  fail: 'bg-fail text-white',
  gold: 'bg-gold text-[#3a2602]',
  nmr: 'bg-nmr text-white',
  'soft-pass': 'bg-pass-bg text-pass',
  'soft-fail': 'bg-fail-bg text-fail',
  'soft-gold': 'bg-gold-bg text-[#92400E]',
}

const labels: Record<BadgeVariant, string> = {
  pass: 'Pass',
  fail: 'Fail',
  gold: 'Gold',
  nmr: 'NMR',
  'soft-pass': 'Pass',
  'soft-fail': 'Fail',
  'soft-gold': 'Gold',
}

interface BadgeProps {
  variant: BadgeVariant
  className?: string
}

export default function Badge({ variant, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-[12px] font-bold tracking-[0.04em] uppercase ${variantClasses[variant]} ${className}`}
    >
      {labels[variant]}
    </span>
  )
}
