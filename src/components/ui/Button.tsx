'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import type { ButtonVariant, ButtonSize } from '@/types'

const variantClasses: Record<ButtonVariant, string> = {
  lime: 'bg-lime text-ink hover:bg-lime-dark',
  ink: 'bg-ink text-white hover:bg-ink-2',
  white: 'bg-white text-ink hover:bg-cream',
  purple: 'bg-purple text-white hover:bg-purple-dark',
  'ghost-light': 'bg-transparent text-white border border-white/40 hover:bg-white/10',
  'ghost-dark': 'bg-transparent text-ink border border-ink/20 hover:bg-ink/5',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-[18px] py-2.5 text-[13px]',
  base: 'px-6 py-4 text-[15px]',
  lg: 'px-8 py-5 text-[16px]',
}

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  onClick?: () => void
  className?: string
  magnetic?: boolean
}

export default function Button({
  children,
  variant = 'ink',
  size = 'base',
  href,
  onClick,
  className = '',
  magnetic = true,
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(ref.current, { x: x * 0.28, y: y * 0.28, duration: 0.3, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    if (!magnetic || !ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' })
  }

  const baseClasses = `inline-flex items-center gap-2.5 rounded-pill font-bold transition-colors leading-none whitespace-nowrap active:translate-y-px ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseClasses}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={baseClasses}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  )
}
