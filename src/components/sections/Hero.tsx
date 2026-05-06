'use client'

import { useRef } from 'react'
import { useGSAP } from '@/hooks/useGSAP'
import { heroEntrance } from '@/animations/sequences'
import Chip from '@/components/ui/Chip'

/* Each word is wrapped in a span so GSAP can stagger-animate them individually */
const headlineWords = [
  { text: 'Is', highlight: false },
  { text: 'your', highlight: false },
  { text: 'supplement', highlight: false },
  { text: 'actually', highlight: true },
  { text: 'safe?', highlight: false },
]

const stats = [
  { value: '200+', label: 'products tested' },
  { value: '28', label: 'brands' },
  { value: '42%', label: 'failure rate' },
  { value: '100%', label: 'published' },
]

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const chipRef = useRef<HTMLDivElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      heroEntrance({
        chip: chipRef.current,
        words: wordRefs.current,
        subtext: subtextRef.current,
        search: searchRef.current,
        stats: statsRef.current,
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="bg-lime"
      style={{ paddingTop: 'clamp(80px,10vw,140px)', paddingBottom: 'clamp(64px,8vw,112px)' }}
    >
      <div className="wrap">
        {/* Eyebrow chip */}
        <div ref={chipRef}>
          <Chip variant="solid" className="!bg-ink !text-lime">
            ★ India&apos;s first blind-testing certifier
          </Chip>
        </div>

        {/* Headline with word-by-word animation */}
        <h1
          className="font-display font-extrabold mt-8 mb-8 max-w-[14ch]"
          style={{ fontSize: 'clamp(60px,11vw,180px)', lineHeight: '0.88', letterSpacing: '-0.045em' }}
        >
          {headlineWords.map((word, i) => (
            <span
              key={i}
              ref={(el) => { wordRefs.current[i] = el }}
              className="inline-block will-change-transform"
            >
              {word.highlight ? (
                <span className="bg-ink text-lime rounded-[12px] px-[0.12em] inline-block">
                  {word.text}
                </span>
              ) : (
                word.text
              )}
              {i < headlineWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>

        {/* Subtext */}
        <p ref={subtextRef} className="text-ink max-w-[52ch] mb-9 text-lede">
          Search any protein, creatine, honey or vitamin. Get real lab results — pass or fail —
          from the only platform that buys, tests, and publishes everything itself.
        </p>

        {/* Search bar */}
        <div
          ref={searchRef}
          className="flex items-center gap-2.5 bg-white border-2 border-ink rounded-pill max-w-[760px] pl-[22px] pr-2 py-2"
        >
          <span className="text-ink flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search any supplement, brand, or ingredient…"
            className="flex-1 border-0 outline-none bg-transparent font-semibold text-[17px] text-ink placeholder:text-gray-500 placeholder:font-medium py-3.5"
          />
          <a
            href="/results"
            className="bg-ink text-white rounded-pill px-6 py-4 text-[15px] font-bold hover:bg-ink-2 transition-colors whitespace-nowrap"
          >
            Search
          </a>
        </div>

        {/* Stats chips */}
        <div ref={statsRef} className="flex flex-wrap gap-2 mt-5">
          {stats.map(({ value, label }) => (
            <Chip key={label}>
              <b className="font-extrabold">{value}</b>&nbsp;{label}
            </Chip>
          ))}
        </div>
      </div>
    </section>
  )
}
