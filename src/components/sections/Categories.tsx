'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import type { CategoryItem } from '@/types'

const categories: CategoryItem[] = [
  { name: 'Protein Powder', count: 68, slug: 'protein' },
  { name: 'Creatine', count: 22, slug: 'creatine' },
  { name: 'Honey · NMR', count: 31, slug: 'honey' },
  { name: 'Fish Oil', count: 14, slug: 'fish-oil' },
  { name: 'Vitamins', count: 19, slug: 'vitamins' },
  { name: 'BCAA / EAA', count: 9, slug: 'bcaa' },
  { name: 'Nut Butters', count: 11, slug: 'nut-butters' },
  { name: 'Protein Bars', count: 8, slug: 'protein-bars' },
]

export default function Categories() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.cats-heading', {
        opacity: 0,
        y: 30,
        duration: DURATION.base,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 85%' },
      })

      gsap.from('.cat-item', {
        opacity: 0,
        x: -24,
        duration: DURATION.fast,
        stagger: STAGGER.tight,
        ease: EASE.out,
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="bg-mustard block-pad">
      <div className="wrap">
        <div className="cats-heading">
          <div className="text-eyebrow text-ink">Browse by category</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Twelve categories. Every product, every batch.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-12">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/results?category=${cat.slug}`}
              className="cat-item bg-ink text-white rounded-pill px-7 py-[22px] flex justify-between items-center hover:bg-purple transition-colors duration-150"
            >
              <span className="font-display font-extrabold text-[19px] tracking-[-0.01em]">
                {cat.name}
              </span>
              <span className="text-[12px] text-white/55 font-semibold">
                {cat.count} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
