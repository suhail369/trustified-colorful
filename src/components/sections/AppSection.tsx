'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'

/* Ambient parallax drift — slow infinite loop, free-tier safe */
function usePhoneAmbient(ref: React.RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
      if (!ref.current) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.to(ref.current, {
        y: -14,
        duration: 3.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    },
    { scope: ref }
  )
}

const phoneItems = [
  {
    initial: 'M',
    brand: 'MuscleBlaze',
    product: 'Biozyme Whey',
    status: 'Pass',
    statusClass: 'bg-pass-bg text-pass',
    bgColor: '#0E0E12',
  },
  {
    initial: 'O',
    brand: 'Optimum',
    product: 'Gold Standard 100%',
    status: 'Gold',
    statusClass: 'bg-gold-bg text-[#92400E]',
    bgColor: '#E8A93B',
  },
  {
    initial: 'N',
    brand: 'Nakpro',
    product: 'Perform Whey',
    status: 'Fail',
    statusClass: 'bg-fail-bg text-fail',
    bgColor: '#F0BFD4',
  },
  {
    initial: 'D',
    brand: 'Dabur',
    product: 'Pure Honey',
    status: 'Pass',
    statusClass: 'bg-pass-bg text-pass',
    bgColor: '#E94BCB',
  },
]

export default function AppSection() {
  const containerRef = useRef<HTMLElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)

  usePhoneAmbient(phoneRef)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.app-text', {
        opacity: 0,
        x: -40,
        duration: DURATION.slow,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
      })

      gsap.from('.app-phone', {
        opacity: 0,
        x: 40,
        duration: DURATION.slow,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 78%' },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-ink block-pad">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-14 items-center">
          {/* Left — text */}
          <div className="app-text">
            <div className="text-eyebrow text-lime">Trustified app · iOS &amp; Android</div>
            <h2
              className="font-display font-extrabold text-white mt-5 mb-5 max-w-[12ch]"
              style={{ fontSize: 'clamp(40px,6vw,88px)', lineHeight: '0.95', letterSpacing: '-0.035em' }}
            >
              Scan it. Check it. Shop safe.
            </h2>
            <p className="text-lede text-white/[0.78] max-w-[50ch]">
              Scan any supplement barcode in store and see its lab report instantly.
              50,000+ downloads. Free forever.
            </p>

            <div className="flex gap-3 mt-8 flex-wrap">
              <Button variant="lime" size="lg" href="/app">
                ▼ App Store
              </Button>
              <Button variant="white" size="lg" href="/app">
                ▶ Google Play
              </Button>
            </div>

            <div className="flex gap-3 flex-wrap mt-7">
              <Chip variant="ghost-light">★ 4.8 App Store</Chip>
              <Chip variant="ghost-light">★ 4.7 Google Play</Chip>
            </div>
          </div>

          {/* Right — phone mockup */}
          <div className="flex justify-center lg:justify-end app-phone">
            <div
              ref={phoneRef}
              className="relative max-w-[320px] w-full rounded-[40px] p-5 border-[12px] border-white shadow-phone bg-lime"
              style={{ aspectRatio: '9/16' }}
            >
              <div
                className="text-[11px] tracking-[0.08em] uppercase font-bold"
                style={{ color: 'rgb(42,42,48)' }}
              >
                Trustified.
              </div>

              <h4
                className="font-display font-extrabold text-[22px] tracking-[-0.02em] mt-2 mb-4"
                style={{ color: 'rgb(42,42,48)' }}
              >
                Is your whey safe?
              </h4>

              {phoneItems.map((item) => (
                <div
                  key={item.product}
                  className="bg-white rounded-[14px] p-3 mb-2 grid gap-2.5 items-center"
                  style={{ gridTemplateColumns: '32px 1fr auto' }}
                >
                  <div
                    className="w-8 h-8 rounded-[8px] flex items-center justify-center font-display font-extrabold text-[13px] text-white"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    {item.initial}
                  </div>
                  <div>
                    <div className="text-[12px] font-bold" style={{ color: 'rgb(42,42,48)' }}>
                      {item.product}
                    </div>
                    <div className="text-[10px] text-gray-500">{item.brand}</div>
                  </div>
                  <span
                    className={`text-[9px] px-2 py-1 rounded-pill font-bold tracking-[0.04em] uppercase ${item.statusClass}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
