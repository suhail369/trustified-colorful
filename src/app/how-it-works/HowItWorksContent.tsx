'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Badge from '@/components/ui/Badge'

/* ── Testing levels data ── */
const standardLevels = [
  { n: '01', name: 'Label accuracy', desc: 'Does the actual nutrient content match what the label claims?' },
  { n: '02', name: 'Heavy metals', desc: 'Lead, arsenic, cadmium, mercury — vs FSSAI maximum limits.' },
  { n: '03', name: 'Amino spiking', desc: 'Detection of cheap aminos used to inflate protein readings.' },
  { n: '04', name: 'Microbiology', desc: 'Total plate count, yeast, mould — manufacturing hygiene.' },
  { n: '05', name: 'Aflatoxins', desc: 'Mycotoxin contamination from supply chain and storage.' },
  { n: '06', name: 'Pesticide residues', desc: '200+ pesticide multi-residue analytical panel.' },
  { n: '07', name: 'FSSAI verdict', desc: "Final pass / fail benchmarked vs India's regulatory limits." },
]

const catTiles = [
  { name: 'Protein Powder', stat: '68 tested · 38% fail', slug: 'protein' },
  { name: 'Creatine', stat: '22 tested · 14% fail', slug: 'creatine' },
  { name: 'Fish Oil', stat: '14 tested · 50% fail', slug: 'fish-oil' },
  { name: 'Vitamins', stat: '19 tested · 32% fail', slug: 'vitamins' },
  { name: 'BCAA / EAA', stat: '9 tested · 22% fail', slug: 'bcaa' },
  { name: 'Nut Butters', stat: '11 tested · 18% fail', slug: 'nut-butters' },
  { name: 'Protein Bars', stat: '8 tested · 25% fail', slug: 'protein-bars' },
  { name: 'Honey · NMR', stat: '31 tested · 61% fail', slug: 'honey' },
  { name: 'Biotin', stat: 'Q2 2026', slug: null },
  { name: 'Collagen', stat: 'Q2 2026', slug: null },
  { name: 'Pre-workout', stat: 'Q3 2026', slug: null },
  { name: 'Electrolytes', stat: 'Q3 2026', slug: null },
]

const tabLabels = ['Standard · 7-Level', 'Gold · 8-Level WADA', 'NMR · Honey']

/* ── Receipt / visual cards ── */
function ReceiptCard() {
  return (
    <div className="aspect-[5/4] rounded-5xl p-8 bg-white flex flex-col justify-between">
      <div>
        <div className="font-mono text-[11px] text-gray-500 tracking-[0.06em] uppercase">
          Purchase Receipt · Trustified Lab Ops
        </div>
        <div className="mt-4 font-display font-extrabold text-[28px] tracking-[-0.02em] text-ink">
          Order #B-2026-031
        </div>
      </div>
      <div>
        {[
          ['Vendor', 'Amazon.in', false],
          ['Product', 'Biozyme Whey 1kg', false],
          ['MRP paid', '₹2,799', false],
          ['Delivered', '14 Mar 2026', false],
          ['Brand notified', 'No', true],
        ].map(([label, value, isFail]) => (
          <div
            key={label as string}
            className="flex justify-between py-2 border-b border-dashed border-ink/[0.18] text-[13px] last:border-0"
          >
            <span className="text-ink">{label as string}</span>
            <b className={isFail ? 'text-fail' : 'text-ink'}>{value as string}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function VideoCard() {
  return (
    <div className="aspect-[5/4] rounded-5xl p-8 bg-ink text-white flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <Chip variant="ghost-light">● REC</Chip>
        <span className="font-mono text-white/65 text-[12px]">14:32 / 21:08</span>
      </div>
      <div className="self-center w-[88px] h-[88px] rounded-full bg-lime flex items-center justify-center text-ink text-[26px]">
        ▶
      </div>
      <div>
        <div className="font-display font-extrabold text-[24px] tracking-[-0.01em]">
          Unboxing — MuscleBlaze Biozyme
        </div>
        <div className="text-white/60 text-[13px] mt-1">412k views · YouTube</div>
      </div>
    </div>
  )
}

function EuroCard() {
  return (
    <div className="aspect-[5/4] rounded-5xl p-8 bg-white flex flex-col justify-between">
      <div>
        <div className="text-eyebrow text-purple">Sample id</div>
        <div className="font-mono text-[14px] mt-1.5 text-ink">EU-IN-2026-031-A</div>
      </div>
      <div
        className="font-display font-extrabold text-ink leading-[1]"
        style={{ fontSize: 'clamp(40px,5vw,72px)', letterSpacing: '-0.04em' }}
      >
        Eurofins<span className="text-magenta">.</span>
      </div>
      <div className="flex gap-2 flex-wrap">
        <Chip>900+ labs</Chip>
        <Chip>62 countries</Chip>
      </div>
    </div>
  )
}

function LabResultCard() {
  return (
    <div className="aspect-[5/4] rounded-5xl p-8 bg-ink text-white flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <Badge variant="pass" />
        <span className="font-mono text-white/65 text-[12px]">B-2026-031</span>
      </div>
      <div
        className="font-display font-extrabold text-white"
        style={{ fontSize: 'clamp(36px,4vw,52px)', lineHeight: '1', letterSpacing: '-0.03em' }}
      >
        Biozyme Performance Whey
      </div>
      <div>
        {[
          ['Protein', '25.2g / 30g'],
          ['Heavy metals', 'Below LOD'],
          ['Amino spiking', 'Not detected'],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between text-[14px] border-b border-white/[0.18] py-2.5 last:border-0"
          >
            <span className="text-white/70">{label}</span>
            <b>{value}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HowItWorksContent() {
  const [activeTab, setActiveTab] = useState(0)
  const heroRef = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const levelsRef = useRef<HTMLElement>(null)
  const catsRef = useRef<HTMLElement>(null)
  const labRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.hiw-hero > *', {
        opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1,
      })
    },
    { scope: heroRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.step-section', {
        opacity: 0, y: 50, duration: DURATION.slow, stagger: 0.2, ease: EASE.out,
        scrollTrigger: { trigger: stepsRef.current, start: 'top 80%' },
      })
    },
    { scope: stepsRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.level-card', {
        opacity: 0, y: 30, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out,
        scrollTrigger: { trigger: levelsRef.current, start: 'top 78%' },
      })
    },
    { scope: levelsRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.cat-tile-item', {
        opacity: 0, y: 30, duration: DURATION.fast, stagger: STAGGER.tight, ease: EASE.out,
        scrollTrigger: { trigger: catsRef.current, start: 'top 78%' },
      })
    },
    { scope: catsRef }
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.lab-col', {
        opacity: 0, x: -40, duration: DURATION.slow, stagger: STAGGER.loose, ease: EASE.out,
        scrollTrigger: { trigger: labRef.current, start: 'top 80%' },
      })
    },
    { scope: labRef }
  )

  return (
    <>
      {/* HERO — lime */}
      <section
        ref={heroRef}
        className="bg-lime"
        style={{ paddingTop: 'clamp(80px,10vw,140px)', paddingBottom: 'clamp(56px,7vw,96px)' }}
      >
        <div className="wrap hiw-hero">
          <Chip variant="solid">★ Methodology</Chip>
          <h1
            className="font-display font-extrabold text-ink mt-7 mb-6 max-w-[14ch]"
            style={{ fontSize: 'clamp(56px,10vw,160px)', lineHeight: '0.9', letterSpacing: '-0.04em' }}
          >
            100% blind. Zero brand influence.
          </h1>
          <p className="text-ink max-w-[56ch] text-lede">
            We buy every product ourselves, record every step, and test it in an independent NABL
            lab. No brand has ever sent us a free sample. No brand ever will.
          </p>
        </div>
      </section>

      {/* 4 STEPS */}
      <div ref={stepsRef}>
        {/* Step 01 — cream, text left / receipt right */}
        <section className="step-section bg-cream block-pad">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
            <div>
              <div
                className="font-display font-extrabold text-magenta leading-[0.82] tracking-[-0.05em]"
                style={{ fontSize: 'clamp(140px,18vw,260px)' }}
              >
                01
              </div>
              <h2 className="font-display font-extrabold text-ink mt-4 mb-5 text-h2">
                We buy it — with our own money.
              </h2>
              <p className="text-[17px] text-ink max-w-[56ch]">
                Every product is purchased anonymously from Amazon, Flipkart, or brand websites. No
                free samples, no gifted units, no special batches. The product we test is the exact
                one you&apos;d get at home.
              </p>
              <div className="flex gap-2 flex-wrap mt-6">
                {['Amazon', 'Flipkart', 'Brand DTC', 'Retail'].map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
            <ReceiptCard />
          </div>
        </section>

        {/* Step 02 — magenta, video left / text right */}
        <section className="step-section bg-magenta block-pad">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
            <VideoCard />
            <div>
              <div
                className="font-display font-extrabold text-ink leading-[0.82] tracking-[-0.05em]"
                style={{ fontSize: 'clamp(140px,18vw,260px)' }}
              >
                02
              </div>
              <h2 className="font-display font-extrabold text-ink mt-4 mb-5 text-h2">
                Every step is recorded on camera.
              </h2>
              <p className="text-[17px] text-ink max-w-[56ch]">
                From doorstep delivery to seal verification to lab handover, the chain of custody is
                filmed and published on YouTube. Tamper-proof. No off-camera moments. Every cut is
                timestamped.
              </p>
              <div className="mt-6">
                <Button variant="ink" href="#">Watch the videos →</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Step 03 — lime, text left / Eurofins right */}
        <section className="step-section bg-lime block-pad">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
            <div>
              <div
                className="font-display font-extrabold text-purple leading-[0.82] tracking-[-0.05em]"
                style={{ fontSize: 'clamp(140px,18vw,260px)' }}
              >
                03
              </div>
              <h2 className="font-display font-extrabold text-ink mt-4 mb-5 text-h2">
                Sealed product, straight to Eurofins.
              </h2>
              <p className="text-[17px] text-ink max-w-[56ch]">
                The sealed product is sent to Eurofins — a globally-recognised testing laboratory,
                NABL-accredited and ISO/IEC 17025 compliant. The lab is given a coded sample. They
                never know which brand they&apos;re testing.
              </p>
              <div className="flex gap-2 flex-wrap mt-6">
                {['NABL accredited', 'ISO/IEC 17025', 'Sealed transit'].map((t) => (
                  <Chip key={t} variant="solid">{t}</Chip>
                ))}
              </div>
            </div>
            <EuroCard />
          </div>
        </section>

        {/* Step 04 — pink, lab result left / text right */}
        <section className="step-section bg-pink block-pad">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
            <LabResultCard />
            <div>
              <div
                className="font-display font-extrabold text-ink leading-[0.82] tracking-[-0.05em]"
                style={{ fontSize: 'clamp(140px,18vw,260px)' }}
              >
                04
              </div>
              <h2 className="font-display font-extrabold text-ink mt-4 mb-5 text-h2">
                Pass or fail — the world sees it.
              </h2>
              <p className="text-[17px] text-ink max-w-[56ch]">
                Once the report is in, we publish — pass or fail. No brand review period. No
                suppression. The full data, the FSSAI thresholds, and our verdict, all on the public
                site within 14 days.
              </p>
              <div className="mt-6">
                <Button variant="ink" href="/results">Browse all 200+ results →</Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* TESTING LEVELS — purple */}
      <section ref={levelsRef} className="bg-purple block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-lime">Testing levels</div>
          <h2 className="font-display font-extrabold text-white mt-3.5 max-w-[18ch] text-h2">
            Two tiers. Both internationally benchmarked.
          </h2>
          <p className="text-lede text-white/[0.78] mt-4 max-w-[60ch]">
            Standard 7-Level meets every FSSAI parameter. Gold (8-Level) adds WADA-compliant doping
            screening.
          </p>

          {/* Tabs */}
          <div className="flex gap-2 mt-8 mb-4 flex-wrap">
            {tabLabels.map((label, i) => (
              <button
                key={label}
                onClick={() => setActiveTab(i)}
                className={`px-[22px] py-3 rounded-pill font-semibold text-[14px] border transition-colors ${
                  activeTab === i
                    ? 'bg-lime text-ink border-lime'
                    : 'bg-white/[0.08] text-white/70 border-white/[0.12] hover:bg-white/[0.14]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Level cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {standardLevels.map((lvl) => (
              <div
                key={lvl.n}
                className="level-card bg-white/[0.06] border border-white/[0.12] rounded-2xl p-[22px]"
              >
                <div className="font-display font-extrabold text-[28px] text-lime">{lvl.n}</div>
                <h3 className="font-display font-bold text-[16px] text-white mt-1.5 mb-2 tracking-[-0.01em]">
                  {lvl.name}
                </h3>
                <p className="text-[13px] text-white/70 leading-[1.5] m-0">{lvl.desc}</p>
              </div>
            ))}
            {/* Gold +1 card */}
            <div className="level-card bg-lime border-lime rounded-2xl p-[22px]">
              <div className="font-display font-extrabold text-[28px] text-purple">+1</div>
              <h3 className="font-display font-bold text-[16px] text-ink mt-1.5 mb-2 tracking-[-0.01em]">
                WADA panel · Gold
              </h3>
              <p className="text-[13px] text-ink leading-[1.5] m-0">
                19 banned-substance screening per WADA code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES — mustard */}
      <section ref={catsRef} className="bg-mustard block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">What gets tested</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Twelve categories live. Eight more in the pipeline.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-12">
            {catTiles.map((cat) =>
              cat.slug ? (
                <Link
                  key={cat.name}
                  href={`/results?category=${cat.slug}`}
                  className="cat-tile-item bg-white rounded-2xl p-6 min-h-[130px] flex flex-col justify-between hover:-translate-y-1 transition-transform duration-150"
                >
                  <h3 className="font-display font-bold text-[17px] text-ink m-0 tracking-[-0.01em]">
                    {cat.name}
                  </h3>
                  <span className="text-[12px] text-gray-500 font-semibold">{cat.stat}</span>
                </Link>
              ) : (
                <div
                  key={cat.name}
                  className="cat-tile-item rounded-2xl p-6 min-h-[130px] flex flex-col justify-between border border-dashed border-ink/25 text-gray-500"
                >
                  <h3 className="font-display font-bold text-[17px] m-0 tracking-[-0.01em]">
                    {cat.name}
                  </h3>
                  <span className="text-[12px] font-semibold">{cat.stat}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* LAB PARTNER — cream */}
      <section ref={labRef} className="bg-cream block-pad">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="lab-col bg-ink text-lime rounded-5xl p-14 aspect-square flex items-center justify-center">
            <span
              className="font-display font-extrabold text-center"
              style={{ fontSize: 'clamp(48px,5vw,80px)', letterSpacing: '-0.04em' }}
            >
              Eurofins<span className="text-magenta">.</span>
            </span>
          </div>
          <div className="lab-col">
            <div className="text-eyebrow text-ink">Lab partner</div>
            <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
              Tested by Eurofins. Trusted worldwide.
            </h2>
            <p className="text-lede text-ink mt-4 max-w-[56ch]">
              Eurofins runs 900+ labs across 62 countries. Our samples are tested at NABL-accredited
              Eurofins facilities under ISO/IEC 17025 — the international benchmark for testing labs.
            </p>
            <div className="flex gap-2 flex-wrap mt-6">
              {['NABL accredited', 'ISO/IEC 17025', '62 countries'].map((t) => (
                <Chip key={t} variant="solid">{t}</Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BOTTOM — ink card, outside full-bleed */}
      <div
        className="bg-ink text-white rounded-5xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 flex-wrap mx-[clamp(20px,4vw,48px)] mb-[clamp(60px,8vw,100px)]"
        style={{ padding: 'clamp(40px,5vw,72px)' }}
      >
        <h3
          className="font-display font-extrabold text-white max-w-[18ch] leading-[1.05] m-0"
          style={{ fontSize: 'clamp(28px,3vw,44px)', letterSpacing: '-0.02em' }}
        >
          See our testing process — every step, on YouTube.
        </h3>
        <Button variant="lime" size="lg" href="#">
          Watch on YouTube →
        </Button>
      </div>
    </>
  )
}
