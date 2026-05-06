'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@/hooks/useGSAP'

const navLinks = [
  { key: 'how-it-works', href: '/how-it-works', label: 'How It Works' },
  { key: 'results', href: '/results', label: 'Results' },
  { key: 'for-brands', href: '/for-brands', label: 'For Brands' },
  { key: 'about', href: '/about', label: 'About' },
]

export default function Header() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useGSAP(
    () => {
      if (!navRef.current || !wrapRef.current) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      /* Shrink nav padding on scroll past 80px */
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onToggle: ({ isActive }) => {
          gsap.to(wrapRef.current, {
            paddingTop: isActive ? '8px' : '14px',
            duration: 0.3,
            ease: 'power2.out',
          })
          gsap.to(navRef.current, {
            boxShadow: isActive
              ? '0 4px 32px -8px rgba(14,14,19,.15)'
              : '0 2px 24px -8px rgba(14,14,19,.12)',
            duration: 0.3,
            ease: 'power2.out',
          })
        },
      })
    },
    { scope: wrapRef }
  )

  /* Active page detection — treat root segment */
  const activeKey = pathname === '/'
    ? 'home'
    : navLinks.find((l) => pathname.startsWith(l.href))?.key ?? ''

  return (
    <div
      ref={wrapRef}
      className="sticky top-0 z-50 px-[clamp(20px,4vw,48px)] pt-[14px] pointer-events-none"
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="pointer-events-auto bg-white border border-line rounded-pill shadow-nav flex items-center justify-between gap-3 px-[22px] pr-2 py-2 max-w-[1280px] mx-auto"
      >
        {/* Brand */}
        <Link
          href="/"
          className="font-display font-extrabold text-[22px] tracking-[-0.03em] text-ink whitespace-nowrap"
        >
          Trustified<span className="text-magenta">.</span>
        </Link>

        {/* Primary links */}
        <div className="hidden md:flex gap-1">
          {navLinks.map(({ key, href, label }) => (
            <Link
              key={key}
              href={href}
              className={`px-4 py-2.5 rounded-pill font-semibold text-[15px] transition-colors ${
                activeKey === key
                  ? 'bg-ink text-lime'
                  : 'text-ink hover:bg-gray-100'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Utility */}
        <div className="flex items-center gap-2">
          <Link
            href="/shop"
            className="text-gray-700 text-[14px] font-medium px-3 py-2 hidden sm:block"
          >
            Shop
          </Link>
          <Link
            href="/app"
            className="bg-ink text-white rounded-pill px-[18px] py-2.5 text-[13px] font-bold hover:bg-ink-2 transition-colors whitespace-nowrap"
          >
            Get the app
          </Link>
        </div>
      </nav>
    </div>
  )
}
