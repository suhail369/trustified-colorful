'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Badge from '@/components/ui/Badge'

const faqItems = [
  {
    question: 'Is Trustified affiliated with any supplement brand?',
    answer:
      'No. Trustified is 100% independent. We accept no funding, equity, or commercial arrangements from supplement brands. Our only revenue is from certification fees paid after testing — and even certified brands cannot influence the publication of any result.',
  },
  {
    question: 'How do you select which products to test?',
    answer:
      'We prioritise high-volume products, frequently searched brands, and consumer requests. We also rotate categories to ensure coverage. Our selection is never influenced by brands.',
  },
  {
    question: 'How often is a certified product re-tested?',
    answer:
      'Standard tier products are re-tested every 6 months. Gold WADA tier every 12 months. Re-testing is mandatory — certifications lapse if not renewed.',
  },
  {
    question: 'Is Trustified government-recognised?',
    answer:
      'We are not a regulatory body. We are an independent consumer-protection platform. Our testing uses NABL-accredited Eurofins labs, which are recognised under FSSAI and international standards.',
  },
  {
    question: 'Can I request a specific product to be tested?',
    answer:
      'Yes — use the "Request a test" form on the Results page. We log all requests and prioritise the most-requested products in our testing schedule.',
  },
  {
    question: 'What if a brand disputes a fail result?',
    answer:
      'Brands may fund an independent re-test at a different NABL-accredited lab. Both reports are published together. See our challenge process on the For Brands page.',
  },
  {
    question: 'Do you make money from affiliate links?',
    answer:
      'We earn a small affiliate commission on verified purchase links. This never influences test selection or results — a product can have affiliate links and still publish a fail result.',
  },
]

const stats = [
  { value: '200+', label: 'Products tested', bg: 'bg-ink text-white', highlight: '' },
  { value: '28', label: 'Brands certified', bg: 'bg-lime text-ink', highlight: '' },
  { value: '42%', label: 'Failure rate', bg: 'bg-magenta text-ink', highlight: '' },
  { value: '380k', label: 'YouTube subs', bg: 'bg-mustard text-ink', highlight: '' },
  { value: '52k', label: 'App downloads', bg: 'bg-lime text-ink', highlight: '' },
  { value: '0', label: 'Free samples accepted', bg: 'bg-ink text-white', highlight: '' },
]

export default function AboutContent() {
  const heroRef = useRef<HTMLElement>(null)
  const storyRef = useRef<HTMLElement>(null)
  const numsRef = useRef<HTMLElement>(null)
  const faqRef = useRef<HTMLElement>(null)
  const disclaimerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.about-hero-content > *', {
        opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1,
      })
    },
    { scope: heroRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.story-col', {
        opacity: 0, y: 40, duration: DURATION.slow, stagger: STAGGER.loose, ease: EASE.out,
        scrollTrigger: { trigger: storyRef.current, start: 'top 80%' },
      })
    },
    { scope: storyRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from(['.nums-heading', '.stat-card'], {
        opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out,
        scrollTrigger: { trigger: numsRef.current, start: 'top 80%' },
      })
    },
    { scope: numsRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.faq-heading', {
        opacity: 0, y: 30, duration: DURATION.base, ease: EASE.out,
        scrollTrigger: { trigger: faqRef.current, start: 'top 85%' },
      })
      gsap.from('.faq-list', {
        opacity: 0, y: 20, duration: DURATION.base, ease: EASE.out,
        scrollTrigger: { trigger: faqRef.current, start: 'top 80%' },
      })
    },
    { scope: faqRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.disc-content', {
        opacity: 0, y: 30, duration: DURATION.base, ease: EASE.out,
        scrollTrigger: { trigger: disclaimerRef.current, start: 'top 80%' },
      })
    },
    { scope: disclaimerRef }
  )

  return (
    <>
      {/* HERO — purple */}
      <section
        ref={heroRef}
        className="bg-purple"
        style={{ paddingTop: 'clamp(80px,10vw,140px)', paddingBottom: 'clamp(56px,7vw,96px)' }}
      >
        <div className="wrap about-hero-content">
          <Chip variant="lime">★ About Trustified</Chip>
          <h1
            className="font-display font-extrabold text-white mt-7 mb-6 max-w-[16ch]"
            style={{ fontSize: 'clamp(56px,10vw,160px)', lineHeight: '0.9', letterSpacing: '-0.045em' }}
          >
            Our duty is to consumers —{' '}
            <em className="not-italic text-lime">not companies.</em>
          </h1>
          <p className="text-lede text-white/[0.85] max-w-[60ch]">
            India&apos;s first 100% blind-testing certification platform for supplements and food.
            We buy, we test, we publish. Whether the brand pays us or not.
          </p>
        </div>
      </section>

      {/* STORY — paper */}
      <section ref={storyRef} className="bg-paper block-pad">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Left text */}
            <div className="story-col">
              <div className="text-eyebrow text-ink">Our story</div>
              <h2 className="font-display font-extrabold text-h2 text-ink mt-3.5 max-w-[18ch]">
                We started because someone had to.
              </h2>
              <p className="text-[17px] leading-[1.65] mt-6 text-ink max-w-[56ch]">
                In 2023, a teardown of an Indian whey protein brand on YouTube went viral — the
                product was found to contain less than 60% of the protein it claimed. The brand sued
                the creator. The story disappeared.
              </p>
              <p className="text-[17px] leading-[1.65] mt-3.5 text-ink max-w-[56ch]">
                We started Trustified to make that conversation impossible to suppress. We buy
                supplements anonymously from the same shelves consumers do. We send them to Eurofins
                — the same lab the world&apos;s largest food companies use. We publish every result.
              </p>
              <p className="text-[17px] leading-[1.65] mt-3.5 text-ink max-w-[56ch]">
                We don&apos;t do paid reviews. We don&apos;t do &ldquo;sponsored testing.&rdquo; We
                have refused six-figure offers to bury a fail. We will keep refusing.
              </p>
            </div>

            {/* Right — founder quote card */}
            <div className="story-col">
              <div className="bg-lime rounded-5xl p-10">
                <div className="text-eyebrow text-ink">From our founder</div>
                <blockquote
                  className="font-display font-bold text-ink mt-4 not-italic"
                  style={{ fontSize: 'clamp(28px,3.5vw,44px)', lineHeight: '1.05', letterSpacing: '-0.02em' }}
                >
                  &ldquo;If we can be bought, we don&apos;t deserve to exist.{' '}
                  <span className="text-magenta">Period.</span>&rdquo;
                </blockquote>
                <div className="flex items-center gap-3.5 mt-8">
                  <div className="w-12 h-12 rounded-full bg-ink text-lime flex items-center justify-center font-display font-extrabold text-[15px]">
                    RM
                  </div>
                  <div>
                    <div className="font-extrabold text-[15px] text-ink">Rohit Mishra</div>
                    <div className="text-[13px] text-gray-700">Founder · ex-Eurofins QC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS — cream */}
      <section ref={numsRef} className="bg-cream block-pad">
        <div className="wrap">
          <div className="nums-heading">
            <div className="text-eyebrow text-ink">By the numbers</div>
            <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
              Three years. The receipts.
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-12">
            {stats.map((s) => (
              <div
                key={s.label}
                className={`stat-card rounded-4xl p-6 min-h-[160px] flex flex-col justify-between ${s.bg}`}
              >
                <div className="text-[12px] font-bold tracking-[0.12em] uppercase opacity-70">
                  {s.label}
                </div>
                <div
                  className="font-display font-extrabold leading-[0.9] tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(40px,5vw,64px)' }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — lime */}
      <section ref={faqRef} className="bg-lime block-pad">
        <div className="wrap">
          <div className="faq-heading">
            <div className="text-eyebrow text-ink">Frequently asked</div>
            <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
              The questions consumers actually ask.
            </h2>
          </div>
          <div className="faq-list mt-10">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* DISCLAIMER — paper */}
      <section ref={disclaimerRef} className="bg-paper block-pad">
        <div className="wrap disc-content">
          <div className="text-eyebrow text-ink">Disclaimer</div>
          <h2 className="font-display font-bold text-ink mt-3.5 max-w-[36ch] text-h3">
            A note on how we describe our findings.
          </h2>
          <div className="bg-cream rounded-5xl p-14 mt-12">
            <p className="text-[14px] text-gray-700 leading-[1.6]">
              Trustified publishes lab results and verdicts based on the samples we tested at the
              time of testing. A pass result reflects compliance against FSSAI and (where applicable)
              WADA parameters for the specific batch tested — it is not a permanent guarantee of all
              current or future production runs by that brand.
            </p>
            <p className="text-[14px] text-gray-700 leading-[1.6] mt-3">
              A fail result reflects non-compliance against the same parameters for the batch tested.
              Brands have the right to challenge any published finding via independent re-testing at
              a different NABL-accredited lab. See &ldquo;Challenge a result&rdquo; on the For Brands
              page.
            </p>
            <p className="text-[14px] text-gray-700 leading-[1.6] mt-3">
              Trustified is not a regulatory body. We are an independent consumer-protection
              platform. Our findings are intended to inform consumer choice, not to substitute for
              regulatory action by FSSAI or other authorities.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap mt-8">
            <Button variant="ink" href="mailto:hello@trustified.in">
              Email the team →
            </Button>
            <Button variant="ghost-dark" href="/for-brands#challenge">
              Challenge a result →
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
