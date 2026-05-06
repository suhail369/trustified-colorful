'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'

const features = [
  {
    icon: '▦',
    title: 'Barcode scanner',
    body: 'Point your camera at any supplement — get the Trustified result in under a second.',
    bg: 'bg-lime',
    iconBg: 'bg-ink text-lime',
  },
  {
    icon: '☆',
    title: 'Saved products',
    body: 'Bookmark results, track your stack, and get alerts when a product is re-tested.',
    bg: 'bg-white',
    iconBg: 'bg-magenta text-ink',
  },
  {
    icon: '◎',
    title: 'Category browse',
    body: 'Filter by protein, creatine, vitamins, and 8 more categories. Sort by pass rate.',
    bg: 'bg-white',
    iconBg: 'bg-purple text-white',
  },
  {
    icon: '→',
    title: 'Buy verified',
    body: 'Every product page links to a Trustified-verified seller carrying the same tested batch.',
    bg: 'bg-mustard',
    iconBg: 'bg-ink text-mustard',
  },
]

const reviews = [
  {
    stars: 5,
    quote: "Found out my protein was amino-spiked the same day I downloaded this. Switched brands immediately. Should be on every gym-goer's phone.",
    name: 'Arjun R.',
    sub: 'Delhi · Verified download',
  },
  {
    stars: 5,
    quote: 'The barcode scan is instant. Scanned 12 products at a supplement store in under 2 minutes. Bought two, left the rest on the shelf.',
    name: 'Priya M.',
    sub: 'Mumbai · App Store review',
  },
  {
    stars: 5,
    quote: "Finally an app that isn’t paid by the brands it rates. The fail list is what makes this trustworthy.",
    name: 'Vikram S.',
    sub: 'Bangalore · Verified download',
  },
]

const mockupRows = [
  { brand: 'MuscleBlaze', title: 'Biozyme Whey', badge: 'pass' as const },
  { brand: 'Optimum Nutrition', title: 'Gold Standard', badge: 'gold' as const },
  { brand: 'Generic Brand', title: 'Raw Concentrate', badge: 'fail' as const },
  { brand: 'Nutrabay', title: 'Creatine Mono', badge: 'pass' as const },
]

export default function AppContent() {
  const heroRef = useRef<HTMLElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const featRef = useRef<HTMLElement>(null)
  const revRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.app-hero > *', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1 })
  }, { scope: heroRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.to(phoneRef.current, {
      y: -18,
      duration: 3.2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  }, { scope: heroRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.feat-card', { opacity: 0, y: 40, duration: DURATION.slow, stagger: STAGGER.loose, ease: EASE.out, scrollTrigger: { trigger: featRef.current, start: 'top 80%' } })
  }, { scope: featRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.rev-card', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out, scrollTrigger: { trigger: revRef.current, start: 'top 80%' } })
  }, { scope: revRef })

  return (
    <>
      {/* HERO — ink */}
      <section
        ref={heroRef}
        className="bg-ink overflow-hidden"
        style={{ paddingTop: 'clamp(80px,10vw,140px)', paddingBottom: 'clamp(56px,7vw,96px)' }}
      >
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 items-center app-hero">
            {/* Left */}
            <div>
              <Chip variant="ghost-light">iOS &amp; Android · Free forever</Chip>
              <h1
                className="font-display font-extrabold text-white mt-7 mb-6 max-w-[16ch]"
                style={{ fontSize: 'clamp(52px,8vw,120px)', lineHeight: '0.9', letterSpacing: '-0.04em' }}
              >
                Scan it. Check it.{' '}
                <em className="not-italic text-lime">Shop safe.</em>
              </h1>
              <p className="text-lede text-white/[0.8] max-w-[48ch]">
                Every supplement in your hand, tested or not. Trustified in your pocket.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="#"
                  className="inline-flex items-center gap-3 bg-white text-ink rounded-pill px-6 py-3.5 font-bold text-[15px] hover:bg-lime transition-colors"
                >
                  <span className="text-[20px]"></span>
                  App Store
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-3 bg-white text-ink rounded-pill px-6 py-3.5 font-bold text-[15px] hover:bg-lime transition-colors"
                >
                  <span className="text-[20px]">▶</span>
                  Google Play
                </Link>
              </div>
              {/* QR grid */}
              <div className="mt-10 flex items-center gap-4">
                <div className="w-[72px] h-[72px] bg-white rounded-[10px] grid grid-cols-7 gap-px p-2 shrink-0">
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-[1px]"
                      style={{ backgroundColor: Math.random() > 0.5 ? '#0C0C0C' : 'transparent' }}
                    />
                  ))}
                </div>
                <div className="text-[13px] text-white/60 font-medium leading-[1.5]">
                  Scan to download<br />
                  <span className="text-white/40">trustified.in/app</span>
                </div>
              </div>
            </div>

            {/* Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div
                ref={phoneRef}
                className="relative w-[280px] rounded-[40px] bg-lime overflow-hidden shadow-phone"
                style={{ aspectRatio: '9/16' }}
              >
                {/* Status bar */}
                <div className="flex justify-between items-center px-6 pt-4 pb-2 text-[11px] font-bold text-ink">
                  <span>9:41</span>
                  <span className="flex gap-1 text-[10px]">▌▌▌ ◉</span>
                </div>
                {/* App bar */}
                <div className="px-5 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-[18px] text-ink tracking-[-0.02em]">Trustified</span>
                    <div className="w-8 h-8 rounded-full bg-ink flex items-center justify-center">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D2FF35" strokeWidth="2.4" strokeLinecap="round">
                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                      </svg>
                    </div>
                  </div>
                  <div className="bg-white/60 rounded-pill px-3 py-2 mt-2 text-[11px] text-ink/60 font-medium">
                    Search products or brands…
                  </div>
                </div>
                {/* Product rows */}
                <div className="px-3 flex flex-col gap-2">
                  {mockupRows.map((row) => (
                    <div key={row.title} className="bg-white rounded-[16px] px-4 py-3 flex items-center justify-between">
                      <div>
                        <div className="text-[9px] uppercase tracking-[0.1em] text-gray-500 font-bold">{row.brand}</div>
                        <div className="font-display font-bold text-[12px] text-ink tracking-[-0.01em]">{row.title}</div>
                      </div>
                      <Badge variant={row.badge} className="!text-[9px] !px-2 !py-0.5" />
                    </div>
                  ))}
                </div>
                {/* Scan button */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                  <div className="w-14 h-14 rounded-full bg-ink flex items-center justify-center shadow-card">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D2FF35" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                      <rect x="7" y="7" width="10" height="10" rx="1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES — cream */}
      <section ref={featRef} className="bg-cream block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">What it does</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Four features. Zero excuses.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {features.map((f) => (
              <div key={f.title} className={`feat-card ${f.bg} rounded-4xl p-7 flex flex-col gap-6 min-h-[280px]`}>
                <div className={`w-12 h-12 rounded-[14px] ${f.iconBg} flex items-center justify-center font-display font-extrabold text-[20px]`}>
                  {f.icon}
                </div>
                <div>
                  <div className="font-display font-extrabold text-[20px] text-ink tracking-[-0.01em] mb-2">{f.title}</div>
                  <p className="text-[14px] text-gray-700 leading-[1.6]">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS — magenta */}
      <section ref={revRef} className="bg-magenta block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">Real users</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            52,000 downloads. Here is what they say.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            {reviews.map((r) => (
              <div key={r.name} className="rev-card bg-white rounded-4xl p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex gap-0.5 text-mustard text-[16px] mb-5">
                    {Array.from({ length: r.stars }).map((_, i) => <span key={i}>★</span>)}
                  </div>
                  <p className="text-[15px] text-ink leading-[1.6] font-medium">&ldquo;{r.quote}&rdquo;</p>
                </div>
                <div>
                  <div className="font-extrabold text-[14px] text-ink">{r.name}</div>
                  <div className="text-[12px] text-gray-500 mt-0.5">{r.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — lime, outside full wrap */}
      <div
        className="bg-lime rounded-5xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 flex-wrap mx-[clamp(20px,4vw,48px)] mb-24"
        style={{ padding: 'clamp(40px,5vw,72px)' }}
      >
        <div>
          <div className="text-eyebrow text-ink">Get the app</div>
          <h3
            className="font-display font-extrabold text-ink max-w-[20ch] leading-[1.0] mt-3"
            style={{ fontSize: 'clamp(28px,3.5vw,48px)', letterSpacing: '-0.025em' }}
          >
            Your supplement stack deserves a second opinion.
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="#"
            className="inline-flex items-center gap-3 bg-ink text-lime rounded-pill px-6 py-3.5 font-bold text-[15px] hover:bg-ink-2 transition-colors"
          >
            <span className="text-[20px]"></span>
            App Store
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-3 bg-ink text-lime rounded-pill px-6 py-3.5 font-bold text-[15px] hover:bg-ink-2 transition-colors"
          >
            <span className="text-[20px]">▶</span>
            Google Play
          </Link>
        </div>
      </div>
    </>
  )
}
