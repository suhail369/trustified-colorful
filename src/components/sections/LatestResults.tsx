'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import type { ProductCard } from '@/types'

const products: ProductCard[] = [
  {
    brand: 'MuscleBlaze',
    title: 'Biozyme Performance Whey',
    date: 'Mar 2026',
    batchId: 'B-2026-031',
    badge: 'pass',
    bgColor: '#D2FF35',
  },
  {
    brand: 'Optimum Nutrition',
    title: 'Gold Standard 100% Whey',
    date: 'Feb 2026',
    batchId: 'B-2026-018',
    badge: 'gold',
    bgColor: '#E8A93B',
  },
  {
    brand: 'Generic Brand',
    title: 'Raw Whey Concentrate',
    date: 'Feb 2026',
    batchId: 'B-2026-016',
    badge: 'fail',
    bgColor: '#F0BFD4',
  },
  {
    brand: 'Nutrabay',
    title: 'Creatine Monohydrate',
    date: 'Jan 2026',
    batchId: 'B-2026-009',
    badge: 'pass',
    bgColor: '#E94BCB',
  },
]

export default function LatestResults() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.results-header', {
        opacity: 0,
        y: 30,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 85%' },
      })

      gsap.from('.product-card', {
        opacity: 0,
        y: 50,
        duration: DURATION.base,
        stagger: STAGGER.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 78%' },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-cream block-pad">
      <div className="wrap">
        {/* Header row */}
        <div className="results-header flex flex-col sm:flex-row justify-between sm:items-end gap-8 flex-wrap">
          <div>
            <div className="text-eyebrow text-ink">Latest results</div>
            <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
              What we tested this month.
            </h2>
          </div>
          <Button variant="ink" href="/results" magnetic={false}>
            View all 200+ →
          </Button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-12">
          {products.map((product) => (
            <Link
              key={product.batchId}
              href="/results"
              className="product-card bg-white rounded-5xl overflow-hidden hover:-translate-y-1 transition-transform duration-200 block"
            >
              {/* Image placeholder */}
              <div
                className="relative flex items-center justify-center"
                style={{ aspectRatio: '1.1/1', backgroundColor: product.bgColor }}
              >
                <span className="font-display font-extrabold text-[32px] tracking-[-0.02em] text-ink opacity-80">
                  {product.brand.split(' ')[0]}
                </span>
                <div className="absolute top-3.5 left-3.5 flex gap-1.5">
                  <Badge variant={product.badge} />
                  {/* Design decision: show gold badge alongside pass for dual-certified products */}
                  {product.badge === 'gold' && <Badge variant="pass" />}
                </div>
              </div>

              {/* Body */}
              <div className="px-[22px] pb-[22px] pt-[18px]">
                <div className="text-[11px] uppercase tracking-[0.1em] text-gray-500 font-bold">
                  {product.brand}
                </div>
                <div className="font-display font-bold text-[19px] leading-[1.18] tracking-[-0.01em] text-ink mt-1.5 mb-3">
                  {product.title}
                </div>
                <div className="text-[12px] text-gray-500 flex justify-between">
                  <span>{product.date}</span>
                  <span className="font-mono">{product.batchId}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
