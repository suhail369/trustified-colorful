'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import type { ProductCard, BadgeVariant } from '@/types'

type FilterKey = 'all' | 'pass' | 'fail' | 'gold' | 'nmr'

const filterLabels: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pass', label: '✓ Pass' },
  { key: 'fail', label: '✕ Fail' },
  { key: 'gold', label: '★ Gold' },
  { key: 'nmr', label: '◉ NMR' },
]

const products: (ProductCard & { bgColor: string })[] = [
  { brand: 'MuscleBlaze', title: 'Biozyme Performance Whey', date: 'Mar 2026', batchId: 'B-2026-031', badge: 'pass', bgColor: '#D2FF35' },
  { brand: 'Optimum Nutrition', title: 'Gold Standard 100% Whey', date: 'Feb 2026', batchId: 'B-2026-018', badge: 'gold', bgColor: '#E8A93B' },
  { brand: 'Generic Brand', title: 'Raw Whey Concentrate', date: 'Feb 2026', batchId: 'B-2026-016', badge: 'fail', bgColor: '#F0BFD4' },
  { brand: 'Nutrabay', title: 'Creatine Monohydrate', date: 'Jan 2026', batchId: 'B-2026-009', badge: 'pass', bgColor: '#E94BCB' },
  { brand: "Nature's Gold", title: 'Pure Raw Organic Honey', date: 'Jan 2026', batchId: 'B-2026-007', badge: 'fail', bgColor: '#F0BFD4' },
  { brand: 'AS-IT-IS', title: 'Whey Protein Concentrate', date: 'Dec 2025', batchId: 'B-2025-204', badge: 'pass', bgColor: '#F4EFE6' },
  { brand: 'MyProtein', title: 'Impact Whey Protein', date: 'Dec 2025', batchId: 'B-2025-198', badge: 'pass', bgColor: '#D2FF35' },
  { brand: 'Unknown Brand', title: 'Omega-3 Fish Oil', date: 'Nov 2025', batchId: 'B-2025-188', badge: 'fail', bgColor: '#F0BFD4' },
  { brand: 'Nutrabay', title: 'Gold 100% Whey Isolate', date: 'Nov 2025', batchId: 'B-2025-181', badge: 'gold', bgColor: '#E8A93B' },
]

const catChips = ['Protein', 'Creatine', 'Honey', 'Vitamins', '+ 7 more']

export default function ResultsContent() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const heroRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.results-hero > *', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1 })
  }, { scope: heroRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.result-card', { opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out, scrollTrigger: { trigger: gridRef.current, start: 'top 85%' } })
  }, { scope: gridRef })

  return (
    <>
      {/* HEADER — lime */}
      <section ref={heroRef} className="bg-lime" style={{ paddingTop: 'clamp(72px,9vw,128px)', paddingBottom: 'clamp(48px,6vw,80px)' }}>
        <div className="wrap results-hero">
          <Chip variant="solid">★ 200+ products tested</Chip>
          <h1 className="font-display font-extrabold text-ink mt-7 mb-7 max-w-[16ch]"
            style={{ fontSize: 'clamp(56px,9vw,140px)', lineHeight: '0.9', letterSpacing: '-0.04em' }}>
            Search any supplement. See the truth.
          </h1>

          {/* Search */}
          <div className="flex items-center gap-2.5 bg-white border-2 border-ink rounded-pill max-w-[760px] pl-[22px] pr-2 py-2 mb-4">
            <span className="text-ink flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input type="search" placeholder="Search by product, brand, ingredient, or category…" className="flex-1 border-0 outline-none bg-transparent font-semibold text-[17px] text-ink placeholder:text-gray-500 placeholder:font-medium py-3.5" />
            <button className="bg-ink text-white rounded-pill px-6 py-4 text-[15px] font-bold hover:bg-ink-2 transition-colors">Search</button>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 items-center">
            {filterLabels.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={`inline-flex items-center gap-2 rounded-pill px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                  activeFilter === key ? 'bg-ink text-lime border-ink border' : 'bg-white border border-line text-ink hover:bg-gray-100'
                }`}
              >
                {label}
              </button>
            ))}
            <span className="w-px h-5 bg-gray-300 mx-1.5" />
            {catChips.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS SHELL — paper */}
      <section className="bg-paper" style={{ paddingTop: '56px', paddingBottom: '96px' }}>
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">

            {/* Sidebar */}
            <aside className="bg-white border border-line rounded-2xl p-6 self-start sticky top-[100px]">
              {[
                {
                  title: 'Status',
                  items: [
                    { label: 'All', count: '200+', checked: true },
                    { label: 'Pass', count: '116', checked: true },
                    { label: 'Fail', count: '84', checked: false },
                  ],
                },
                {
                  title: 'Certification',
                  items: [
                    { label: 'Standard 7-Level', count: '147', checked: true },
                    { label: 'Gold WADA', count: '22', checked: false },
                    { label: 'NMR', count: '31', checked: false },
                  ],
                },
                {
                  title: 'Category',
                  items: [
                    { label: 'Protein Powder', count: '68', checked: false },
                    { label: 'Creatine', count: '22', checked: false },
                    { label: 'Honey', count: '31', checked: false },
                    { label: 'Vitamins', count: '19', checked: false },
                    { label: 'Fish Oil', count: '14', checked: false },
                  ],
                },
              ].map((group, gi) => (
                <div key={group.title} className={gi > 0 ? 'mt-5 pt-5 border-t border-gray-100' : ''}>
                  <h4 className="text-[12px] tracking-[0.14em] uppercase font-extrabold text-ink mb-3">
                    {group.title}
                  </h4>
                  <div className="grid gap-2">
                    {group.items.map((item) => (
                      <label key={item.label} className="flex items-center gap-2.5 text-[14px] cursor-pointer font-medium text-ink">
                        <input type="checkbox" defaultChecked={item.checked} className="accent-ink" />
                        {item.label}
                        <span className="ml-auto text-gray-500 text-[12px]">{item.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-5 pt-5 border-t border-gray-100">
                <h4 className="text-[12px] tracking-[0.14em] uppercase font-extrabold text-ink mb-3">Brand</h4>
                <div className="grid gap-2">
                  {['MuscleBlaze', 'Optimum Nutrition', 'MyProtein', 'Nutrabay', 'AS-IT-IS'].map((b) => (
                    <label key={b} className="flex items-center gap-2.5 text-[14px] cursor-pointer font-medium text-ink">
                      <input type="checkbox" className="accent-ink" /> {b}
                    </label>
                  ))}
                  <Link href="#" className="text-[13px] text-purple font-bold mt-1">
                    View all 28 brands →
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main results */}
            <div ref={gridRef}>
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <div className="text-[14px] text-ink">
                    Showing <b className="font-extrabold">12</b> of{' '}
                    <b className="font-extrabold">200+</b> results
                  </div>
                  <div className="flex gap-4 text-[13px] text-gray-700 mt-1.5 flex-wrap">
                    {[['#16A34A', '6 passed'], ['#DC2626', '3 failed'], ['#F59E0B', '2 gold'], ['#0891B2', '1 NMR']].map(([color, label]) => (
                      <span key={label} className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: color }} />
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
                <select className="px-[18px] py-3 rounded-pill border-2 border-ink bg-white font-semibold text-[14px] text-ink">
                  <option>Newest first</option>
                  <option>Oldest first</option>
                  <option>Brand A–Z</option>
                </select>
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {products.map((p) => (
                  <Link
                    key={p.batchId}
                    href={`/results/${p.batchId}`}
                    className="result-card bg-white rounded-4xl overflow-hidden hover:-translate-y-1 transition-transform duration-200 block"
                  >
                    <div className="relative flex items-center justify-center" style={{ aspectRatio: '4/3', backgroundColor: p.bgColor }}>
                      <span className="font-display font-extrabold text-[32px] tracking-[-0.02em] text-ink opacity-85">
                        {p.brand.split(' ')[0]}
                      </span>
                      <div className="absolute top-3.5 left-3.5 flex gap-1.5">
                        <Badge variant={p.badge} />
                        {p.badge === 'gold' && <Badge variant="pass" />}
                      </div>
                    </div>
                    <div className="px-[22px] pb-[22px] pt-[18px]">
                      <div className="text-[11px] uppercase tracking-[0.1em] text-gray-500 font-bold">{p.brand}</div>
                      <div className="font-display font-bold text-[19px] leading-[1.18] tracking-[-0.01em] text-ink mt-1.5 mb-3">{p.title}</div>
                      <div className="flex justify-between text-[12px] text-gray-500">
                        <span>{p.date}</span>
                        <span className="font-mono">{p.batchId}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex gap-1.5 justify-center mt-12">
                {['‹', '1', '2', '3', '4', '…', '12', '›'].map((p, i) => (
                  <Link
                    key={i}
                    href="#"
                    className={`w-11 h-11 inline-flex items-center justify-center rounded-pill border border-line text-[14px] font-semibold transition-colors ${
                      p === '1' ? 'bg-ink text-lime border-ink' : 'text-ink hover:bg-gray-100'
                    }`}
                  >
                    {p}
                  </Link>
                ))}
              </div>

              {/* Empty CTA */}
              <div className="bg-magenta rounded-5xl p-14 mt-18 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 flex-wrap mt-16">
                <div>
                  <div className="text-eyebrow text-ink">Don&apos;t see your product?</div>
                  <h3 className="font-display font-extrabold text-ink mt-3 max-w-[22ch] leading-[1.0] m-0"
                    style={{ fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-0.03em' }}>
                    We haven&apos;t tested it — request the next batch.
                  </h3>
                </div>
                <Button variant="ink" size="lg" href="#">Request a test →</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
