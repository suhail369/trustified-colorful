'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@/hooks/useGSAP'
import { countUp } from '@/animations/sequences'
import { DURATION, EASE, STAGGER } from '@/animations/variants'

interface Stat {
  value: number
  suffix: string
  label: string
  animate: boolean
}

const stats: Stat[] = [
  {
    value: 42,
    suffix: '%',
    label: 'of products we tested failed at least one FSSAI parameter.',
    animate: true,
  },
  {
    value: 200,
    suffix: '+',
    label: 'products blind-tested across 28 brands since 2024.',
    animate: true,
  },
  {
    value: 0,
    suffix: '',
    label: 'free samples accepted from any brand. Ever.',
    animate: false,
  },
]

export default function Proof() {
  const containerRef = useRef<HTMLElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      /* Heading fade-up */
      gsap.from('.proof-heading', {
        opacity: 0,
        y: 30,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 85%' },
      })

      /* Cell stagger */
      gsap.from('.proof-cell', {
        opacity: 0,
        y: 50,
        duration: DURATION.base,
        stagger: STAGGER.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
      })

      /* Count-up for animated stats */
      stats.forEach((stat, i) => {
        if (!stat.animate || !numRefs.current[i]) return
        countUp(numRefs.current[i]!, stat.value, containerRef.current!)
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-magenta block-pad">
      <div className="wrap">
        <div className="proof-heading">
          <div className="text-eyebrow text-ink">By the numbers</div>
          <h2
            className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2"
          >
            The supplement industry has a trust problem. We have receipts.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="proof-cell bg-ink text-white rounded-5xl p-8 min-h-[220px] flex flex-col justify-between"
            >
              <div
                className="stat-num font-display font-extrabold"
              >
                <span ref={(el) => { numRefs.current[i] = el }}>
                  {stat.value}
                </span>
                <sup className="text-[0.45em] text-lime ml-1">{stat.suffix}</sup>
              </div>
              <div className="text-[14px] text-white/65 mt-3 max-w-[28ch] leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
