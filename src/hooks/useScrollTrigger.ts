'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from './useGSAP'
import { DURATION, EASE, FROM, ST_START } from '@/animations/variants'

interface UseScrollRevealOptions {
  selector?: string
  stagger?: number
  from?: gsap.TweenVars
  start?: string
}

/* Returns a ref to attach to a container element.
   On scroll entry, fades up all children matching `selector` (or the container itself). */
export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {}
) {
  const containerRef = useRef<T>(null)
  const { selector, stagger = 0, from = FROM.fadeUp, start = ST_START } = options

  useGSAP(
    () => {
      if (!containerRef.current) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const targets = selector
        ? containerRef.current.querySelectorAll(selector)
        : [containerRef.current]

      gsap.from(targets, {
        ...from,
        duration: DURATION.base,
        stagger,
        ease: EASE.out,
        scrollTrigger: {
          trigger: containerRef.current,
          start,
        },
      })
    },
    { scope: containerRef }
  )

  return containerRef
}
