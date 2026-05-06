'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'

const levels = [
  { n: '01', name: 'Label accuracy' },
  { n: '02', name: 'Heavy metals' },
  { n: '03', name: 'Amino spiking' },
  { n: '04', name: 'Microbiology' },
  { n: '05', name: 'Aflatoxins' },
  { n: '06', name: 'Pesticides' },
  { n: '07', name: 'FSSAI verdict' },
]

const labRows = [
  { param: 'Protein per 30g serving', claimed: '25.0 g', found: '25.2 g' },
  { param: 'Carbohydrates', claimed: '2.5 g', found: '2.7 g' },
  { param: 'Lead', claimed: '≤0.1 ppm', found: '<0.01 ppm' },
  { param: 'Arsenic', claimed: '≤0.1 ppm', found: '<0.01 ppm' },
  { param: 'Cadmium', claimed: '≤0.1 ppm', found: '<0.005 ppm' },
  { param: 'Total plate count', claimed: '≤10⁴ cfu/g', found: '3.2×10² cfu/g' },
  { param: 'Yeast & mould', claimed: '≤100 cfu/g', found: '<10 cfu/g' },
  { param: 'Aflatoxin B1', claimed: '≤2 ppb', found: 'Not detected' },
  { param: 'Amino acid spiking', claimed: 'None', found: 'Not detected' },
]

const relatedProducts = [
  { title: 'Biozyme Isolate Performance', badge: 'pass', bgColor: '#E8A93B' },
  { title: 'Creatine Monohydrate', badge: 'pass', bgColor: '#D2FF35' },
  { title: 'Beginner Whey Pro', badge: 'fail', bgColor: '#F0BFD4' },
  { title: 'Super Mass Gainer XXL', badge: 'pass', bgColor: '#E94BCB' },
] as const

export default function ProductContent() {
  const headRef = useRef<HTMLElement>(null)
  const bodyRef = useRef<HTMLElement>(null)
  const relatedRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.product-head > *', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1 })
  }, { scope: headRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.body-col', { opacity: 0, y: 40, duration: DURATION.slow, stagger: STAGGER.loose, ease: EASE.out, scrollTrigger: { trigger: bodyRef.current, start: 'top 80%' } })
  }, { scope: bodyRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.rel-card', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out, scrollTrigger: { trigger: relatedRef.current, start: 'top 80%' } })
  }, { scope: relatedRef })

  return (
    <>
      {/* HEAD — lime */}
      <section ref={headRef} className="bg-lime" style={{ paddingTop: 'clamp(56px,7vw,96px)', paddingBottom: 'clamp(40px,5vw,72px)' }}>
        <div className="wrap product-head">
          {/* Breadcrumbs */}
          <nav className="flex gap-2 text-[13px] text-gray-700 flex-wrap items-center mb-8">
            <Link href="/results" className="font-semibold hover:text-ink">Results</Link>
            <span className="text-gray-500">/</span>
            <Link href="/results?category=protein" className="font-semibold hover:text-ink">Protein Powder</Link>
            <span className="text-gray-500">/</span>
            <Link href="#" className="font-semibold hover:text-ink">MuscleBlaze</Link>
            <span className="text-gray-500">/</span>
            <span>Biozyme Performance Whey</span>
          </nav>

          {/* Hero row */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 items-end">
            <div>
              <Badge variant="pass" className="text-[14px] !px-4 !py-2" />
              <span className="ml-2 text-[14px] font-bold text-ink">✓ Pass · 7-Level certified</span>
              <h1 className="font-display font-extrabold text-ink mt-3.5 mb-6"
                style={{ fontSize: 'clamp(44px,6.5vw,104px)', lineHeight: '0.9', letterSpacing: '-0.04em' }}>
                Biozyme Performance Whey, 1kg.
              </h1>
              <Link href="#" className="inline-flex items-center gap-2.5 bg-ink text-white rounded-pill px-[18px] py-2.5 font-bold text-[14px]">
                ★ MuscleBlaze · view all 9 products →
              </Link>
              <div className="flex gap-2 flex-wrap mt-6">
                <Chip>Tested 14 Mar 2026</Chip>
                <Chip className="font-mono">Batch B-2026-031</Chip>
                <Chip>Eurofins · NABL</Chip>
              </div>
            </div>

            {/* Product card */}
            <div className="bg-white rounded-5xl p-9 aspect-[1.1/1] flex flex-col justify-between relative">
              <div className="flex gap-2">
                <Badge variant="pass" />
              </div>
              <div className="font-display font-extrabold text-ink leading-[0.9]" style={{ fontSize: 'clamp(56px,7vw,104px)', letterSpacing: '-0.04em' }}>
                MuscleBlaze<br />Biozyme.
              </div>
              <div className="flex gap-2 flex-wrap">
                <Chip className="font-mono">SKU MB-BZ-1K-CHC</Chip>
                <Chip>₹2,799 MRP</Chip>
              </div>
            </div>
          </div>

          {/* 7-level scorecard */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mt-14">
            {levels.map((lvl) => (
              <div key={lvl.n} className="bg-white rounded-[18px] p-[18px] min-h-[130px] flex flex-col justify-between">
                <div className="font-display font-extrabold text-[22px] text-pass">{lvl.n}</div>
                <div>
                  <div className="text-[13px] font-bold text-ink mb-2">{lvl.name}</div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-pill text-[11px] font-bold uppercase tracking-[0.04em] bg-pass-bg text-pass">
                    Pass
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BODY — paper */}
      <section ref={bodyRef} className="bg-paper block-pad">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8">
            {/* Lab results table */}
            <div className="body-col bg-white rounded-4xl p-8">
              <h2 className="font-display font-extrabold text-ink mb-5"
                style={{ fontSize: 'clamp(24px,2.6vw,36px)', letterSpacing: '-0.02em', lineHeight: '1' }}>
                Lab results,{' '}
                <em className="not-italic text-magenta">in detail.</em>
              </h2>
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {['Parameter', 'Claimed', 'Found', 'Result'].map((h, i) => (
                      <th key={h} className={`text-[11px] tracking-[0.12em] uppercase font-bold text-gray-500 pb-3 border-b border-gray-100 ${i > 0 ? 'text-right' : 'text-left'}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {labRows.map((row) => (
                    <tr key={row.param} className="border-b border-gray-100 last:border-0">
                      <td className="py-3.5 text-[14px] text-gray-700">{row.param}</td>
                      <td className="py-3.5 text-right font-bold font-mono text-[13px] text-ink">{row.claimed}</td>
                      <td className="py-3.5 text-right font-bold font-mono text-[13px] text-ink">{row.found}</td>
                      <td className="py-3.5 text-right">
                        <Badge variant="soft-pass" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right column */}
            <div className="body-col flex flex-col gap-6">
              {/* Video card */}
              <div className="bg-ink text-white rounded-4xl flex flex-col justify-between p-7" style={{ aspectRatio: '16/10' }}>
                <div className="flex justify-between items-center">
                  <Chip variant="ghost-light">▶ Unboxing</Chip>
                  <span className="font-mono text-white/60 text-[12px]">21:08</span>
                </div>
                <div className="self-center w-[88px] h-[88px] rounded-full bg-lime flex items-center justify-center text-ink text-[26px]">
                  ▶
                </div>
                <div>
                  <div className="font-display font-extrabold text-[22px] tracking-[-0.01em]">
                    Biozyme — Live Unboxing
                  </div>
                  <div className="text-white/60 text-[12px] mt-1">412k views · 16 Mar 2026</div>
                </div>
              </div>

              {/* PDF card */}
              <div className="bg-cream rounded-4xl p-8 flex gap-5 items-center">
                <div className="w-16 h-20 bg-ink text-lime rounded-[8px] flex items-center justify-center font-display font-extrabold text-[14px] shrink-0">
                  PDF
                </div>
                <div className="flex-1">
                  <div className="font-display font-bold text-[18px] text-ink tracking-[-0.01em]">
                    Eurofins lab report
                  </div>
                  <div className="text-[13px] text-gray-700 mt-0.5">EU-IN-2026-031-A · 8 pages</div>
                </div>
                <Button variant="ink" size="sm" href="#">Download</Button>
              </div>

              {/* Buy panel */}
              <div className="bg-magenta rounded-4xl p-8">
                <div className="text-eyebrow text-ink">Buy verified</div>
                <h2 className="font-display font-extrabold text-ink mt-2 mb-2" style={{ fontSize: 'clamp(24px,2.6vw,36px)', letterSpacing: '-0.02em', lineHeight: '1' }}>
                  Bag this exact batch.
                </h2>
                <p className="text-[14px] text-ink mt-2 mb-4">
                  Trustified-verified seller. Same SKU, same batch we tested. Affiliate link.
                </p>
                <Button variant="ink" href="#">Shop on trustified.in →</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED — cream */}
      <section ref={relatedRef} className="bg-cream block-pad">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 flex-wrap">
            <div>
              <div className="text-eyebrow text-ink">Also tested</div>
              <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
                More from MuscleBlaze.
              </h2>
            </div>
            <Button variant="ink" href="#">View brand profile →</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
            {relatedProducts.map((p) => (
              <Link
                key={p.title}
                href="/results/demo"
                className="rel-card bg-white rounded-4xl overflow-hidden hover:-translate-y-1 transition-transform duration-200 block"
              >
                <div className="relative flex items-center justify-center" style={{ aspectRatio: '1.1/1', backgroundColor: p.bgColor }}>
                  <span className="font-display font-extrabold text-[28px] tracking-[-0.02em] text-ink opacity-85">
                    {p.title.split(' ')[0]}
                  </span>
                  <div className="absolute top-3.5 left-3.5">
                    <Badge variant={p.badge} />
                  </div>
                </div>
                <div className="px-[22px] pb-[22px] pt-[18px]">
                  <div className="text-[11px] uppercase tracking-[0.1em] text-gray-500 font-bold">MuscleBlaze</div>
                  <div className="font-display font-bold text-[18px] leading-[1.18] tracking-[-0.01em] text-ink mt-1.5">{p.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BUY CTA — lime, outside wrap */}
      <div
        className="bg-lime rounded-5xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 flex-wrap mx-[clamp(20px,4vw,48px)] mb-24"
        style={{ padding: 'clamp(40px,5vw,72px)' }}
      >
        <h3 className="font-display font-extrabold text-ink max-w-[18ch] leading-[1.0] m-0"
          style={{ fontSize: 'clamp(28px,3.5vw,48px)', letterSpacing: '-0.025em' }}>
          Want this exact batch verified by Trustified?
        </h3>
        <Button variant="ink" size="lg" href="#">Shop on trustified.in →</Button>
      </div>
    </>
  )
}
