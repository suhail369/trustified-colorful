'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Button from '@/components/ui/Button'
import type { ProcessStep } from '@/types'

const steps: ProcessStep[] = [
  {
    number: '01',
    heading: 'We buy it ourselves',
    description: 'Anonymous purchases from Amazon, Flipkart and retail. Brands never know.',
  },
  {
    number: '02',
    heading: 'Recorded unboxing',
    description: 'Every step filmed. Seal, batch, packaging — verified on camera.',
  },
  {
    number: '03',
    heading: 'Sent to Eurofins',
    description: 'NABL-accredited lab. ISO/IEC 17025. Sample coded, brand hidden.',
  },
  {
    number: '04',
    heading: 'Published — pass or fail',
    description: 'Full report on web, app and YouTube within 14 days.',
  },
]

export default function Process() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.process-heading', {
        opacity: 0,
        y: 30,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 85%' },
      })

      gsap.from('.process-step', {
        opacity: 0,
        y: 50,
        duration: DURATION.base,
        stagger: STAGGER.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 78%' },
      })

      gsap.from('.process-cta', {
        opacity: 0,
        y: 20,
        duration: DURATION.fast,
        ease: EASE.out,
        scrollTrigger: { trigger: '.process-cta', start: 'top 90%' },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-purple block-pad">
      <div className="wrap">
        {/* Heading */}
        <div className="process-heading">
          <div className="text-eyebrow text-lime">How blind testing works</div>
          <h2 className="font-display font-extrabold text-white mt-3.5 max-w-[18ch] text-h2">
            Four steps. Recorded on camera. Published in full.
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {steps.map((step) => (
            <div
              key={step.number}
              className="process-step bg-white/[0.08] border border-white/[0.14] rounded-5xl p-7 min-h-[240px] flex flex-col justify-between"
            >
              <div className="font-display font-extrabold text-[28px] text-lime">
                {step.number}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[24px] leading-[1.1] tracking-[-0.02em] text-white mt-0">
                  {step.heading}
                </h3>
                <p className="text-[14px] text-white/[0.78] mt-3 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="process-cta mt-10">
          <Button variant="lime" size="lg" href="/how-it-works">
            Learn the methodology →
          </Button>
        </div>
      </div>
    </section>
  )
}
