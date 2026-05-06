import type { gsap } from 'gsap'

/* Shared GSAP timing constants — use these everywhere for visual consistency */

export const DURATION = {
  fast: 0.4,
  base: 0.6,
  slow: 0.8,
} as const

export const EASE = {
  out: 'power2.out',
  outStrong: 'expo.out',
  elastic: 'elastic.out(1, 0.3)',
} as const

export const STAGGER = {
  tight: 0.06,
  base: 0.1,
  loose: 0.15,
} as const

/* Reusable from-state presets */
export const FROM = {
  fadeUp: { opacity: 0, y: 40 },
  fadeUpFar: { opacity: 0, y: 80 },
  fadeIn: { opacity: 0 },
  scaleIn: { opacity: 0, scale: 0.92 },
} as const

/* Default ScrollTrigger start point */
export const ST_START = 'top 80%' as const
