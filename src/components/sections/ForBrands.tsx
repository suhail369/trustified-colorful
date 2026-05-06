'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Button from '@/components/ui/Button'

export default function ForBrands() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.brands-left', {
        opacity: 0,
        x: -40,
        duration: DURATION.slow,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
      })

      gsap.from('.brands-card', {
        opacity: 0,
        y: 40,
        duration: DURATION.base,
        stagger: STAGGER.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 78%' },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-pink block-pad">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-end">
          {/* Left — text */}
          <div className="brands-left">
            <div className="text-eyebrow text-ink">For supplement brands</div>
            <h2
              className="font-display font-extrabold text-ink mt-6 mb-6"
              style={{ fontSize: 'clamp(40px,6vw,88px)', lineHeight: '0.95', letterSpacing: '-0.035em' }}
            >
              Prove your product is clean. Get Trustified.
            </h2>
            <p className="text-lede text-ink max-w-[52ch]">
              India&apos;s only 100% blind testing certification. We buy your product anonymously,
              test it independently, publish results — pass or fail.
            </p>
            <div className="mt-6">
              <Button variant="ink" size="lg" href="/for-brands">
                Apply for certification →
              </Button>
            </div>
          </div>

          {/* Right — cert tier cards */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="brands-card bg-ink rounded-2xl p-6">
              <div className="text-eyebrow text-lime mb-2">Standard</div>
              <h3 className="font-display font-bold text-[28px] leading-[1.15] tracking-[-0.015em] text-white mt-2 mb-2">
                7-Level
              </h3>
              <p className="text-[13px] text-white/65 leading-relaxed">
                FSSAI panel + heavy metals + amino spiking
              </p>
            </div>
            <div className="brands-card bg-lime rounded-2xl p-6">
              <div className="text-eyebrow text-ink mb-2">Gold</div>
              <h3 className="font-display font-bold text-[28px] leading-[1.15] tracking-[-0.015em] text-ink mt-2 mb-2">
                8-Level WADA
              </h3>
              <p className="text-[13px] text-ink leading-relaxed">
                For competitive athletes. Banned-substance screen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
