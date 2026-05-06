'use client'

import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@/hooks/useGSAP'
import { DURATION, EASE, STAGGER } from '@/animations/variants'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Badge from '@/components/ui/Badge'
import Accordion from '@/components/ui/Accordion'

const whyStats = [
  {
    value: '3.4×',
    desc: 'More clicks on Amazon listings with the Trustified badge vs unbadged peers (avg, our certified brands).',
    bg: 'bg-lime',
  },
  {
    value: '62%',
    desc: 'of Indian consumers say they\'d switch supplements based on independent testing (Trustified survey, 2025).',
    bg: 'bg-pink',
  },
  {
    value: '28',
    desc: 'brands certified to date. 0 paid for a passing result. Every report public.',
    bg: 'bg-mustard',
  },
]

const certSteps = [
  { n: '01', heading: 'Apply', desc: 'Submit the form below. We confirm scope and pricing within 3 working days.' },
  { n: '02', heading: 'We buy blindly', desc: 'We purchase your product anonymously from retail. You never send us samples.' },
  { n: '03', heading: 'Lab tests', desc: 'Eurofins runs the 7-Level (or 8-Level Gold) panel. Coded sample, blind to brand.' },
  { n: '04', heading: 'Published', desc: 'Pass or fail, we publish on web, app and YouTube within 14 days. No exceptions.' },
]

const whatYouGet = [
  { badge: <Badge variant="pass" />, heading: 'Trustified Certified badge', desc: 'For your packaging, ads, Amazon A+ content, marketplace listings.' },
  { badge: <Badge variant="gold" />, heading: 'Dedicated brand profile', desc: 'A public page on trustified.in showing all your tested products + pass/fail record.' },
  { badge: <Badge variant="soft-pass" />, heading: 'Database inclusion', desc: 'Indexed on every search query — by ingredient, brand, category — across web and app.' },
  { badge: <Badge variant="soft-gold" />, heading: 'Re-testing every 6 months', desc: 'Standard tier re-tests every 6 months; Gold every 12. Continuous credibility.' },
  { badge: <Badge variant="soft-fail" />, heading: 'YouTube coverage', desc: "Featured on the Trustified YouTube channel — 380k subscribers, India's largest supplement audience." },
  { badge: <Badge variant="soft-pass" />, heading: 'Affiliate routing', desc: 'Verified buy-now links from your product page to your DTC store or Amazon listing.' },
]

const nonNegotiables = [
  { question: 'Results are published whether you pass or fail.', answer: 'This is non-negotiable. We have never suppressed a result and never will. If you pass, great. If you fail, the result is published exactly as returned by the lab.' },
  { question: 'You cannot review, edit, suppress or delay any report.', answer: 'We do not share draft reports with brands before publication. The moment the lab result is processed, it goes live.' },
  { question: 'You waive the right to legal action against published findings.', answer: 'Brands must agree in writing to our terms before applying. The terms include a waiver of legal action against factually accurate lab findings.' },
  { question: 'Our purchase is anonymous — no special batches, no insider tips.', answer: 'We purchase from public retail channels. If you attempt to identify or intercept our purchase to swap in a special batch, your certification is revoked permanently.' },
  { question: 'Certification is per-SKU. Variants need separate testing.', answer: 'A pass for Chocolate Biozyme 1kg does not cover Vanilla Biozyme 1kg or Biozyme Isolate. Each variant is a separate SKU and needs separate testing.' },
]

/* Form component */
function ApplicationForm() {
  const [form, setForm] = useState({
    brand: '', contact: '', email: '', phone: '', product: '', tier: 'Standard · 7-Level', notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const inputCls = 'border-0 outline-none bg-white rounded-pill px-[22px] py-4 font-semibold text-[15px] text-ink w-full placeholder:text-gray-500 placeholder:font-medium'
  const labelCls = 'text-[12px] tracking-[0.12em] uppercase font-bold text-ink'

  return (
    <div className="bg-cream rounded-5xl p-14 mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Brand name</span>
          <input name="brand" value={form.brand} onChange={handleChange} placeholder="e.g. MuscleBlaze" className={inputCls} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Contact person</span>
          <input name="contact" value={form.contact} onChange={handleChange} placeholder="Full name" className={inputCls} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Work email</span>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@brand.com" className={inputCls} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Phone</span>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91" className={inputCls} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Product (SKU)</span>
          <input name="product" value={form.product} onChange={handleChange} placeholder="Product name + size" className={inputCls} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelCls}>Tier</span>
          <select name="tier" value={form.tier} onChange={handleChange} className={`${inputCls} appearance-none`}>
            <option>Standard · 7-Level</option>
            <option>Gold · 8-Level WADA</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-1.5 mt-3.5">
        <span className={labelCls}>Anything else</span>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Volume, timeline, special considerations…"
          className="border-0 outline-none bg-white rounded-2xl px-[22px] py-[18px] font-semibold text-[15px] text-ink w-full min-h-[120px] resize-y placeholder:text-gray-500 placeholder:font-medium"
        />
      </label>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 gap-4">
        <span className="text-[13px] text-gray-700">We respond within 3 working days.</span>
        <Button variant="ink" size="lg" onClick={() => {}}>Submit application →</Button>
      </div>
    </div>
  )
}

export default function ForBrandsContent() {
  const heroRef = useRef<HTMLElement>(null)
  const whyRef = useRef<HTMLElement>(null)
  const howRef = useRef<HTMLElement>(null)
  const getsRef = useRef<HTMLElement>(null)
  const pricingRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.fb-hero > *', { opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.outStrong, delay: 0.1 })
  }, { scope: heroRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.why-card', { opacity: 0, y: 50, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.out, scrollTrigger: { trigger: whyRef.current, start: 'top 78%' } })
  }, { scope: whyRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.cert-step', { opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.base, ease: EASE.out, scrollTrigger: { trigger: howRef.current, start: 'top 78%' } })
  }, { scope: howRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.get-card', { opacity: 0, y: 40, duration: DURATION.base, stagger: STAGGER.tight, ease: EASE.out, scrollTrigger: { trigger: getsRef.current, start: 'top 78%' } })
  }, { scope: getsRef })

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.price-card', { opacity: 0, y: 40, duration: DURATION.slow, stagger: STAGGER.loose, ease: EASE.out, scrollTrigger: { trigger: pricingRef.current, start: 'top 78%' } })
  }, { scope: pricingRef })

  return (
    <>
      {/* HERO — magenta */}
      <section ref={heroRef} className="bg-magenta" style={{ paddingTop: 'clamp(80px,10vw,140px)', paddingBottom: 'clamp(56px,7vw,96px)' }}>
        <div className="wrap fb-hero">
          <Chip variant="solid">★ For supplement brands</Chip>
          <h1 className="font-display font-extrabold text-ink mt-7 mb-6 max-w-[14ch]"
            style={{ fontSize: 'clamp(56px,10vw,168px)', lineHeight: '0.9', letterSpacing: '-0.045em' }}>
            Prove your product is{' '}
            <span className="bg-ink text-lime rounded-[12px] px-[0.12em] inline-block">actually</span>{' '}
            clean.
          </h1>
          <p className="text-lede text-ink max-w-[60ch] font-medium">
            Get Trustified-certified. We buy your product anonymously, test it independently in an
            NABL-accredited lab, and publish the result — pass or fail. The badge consumers actually
            believe.
          </p>
          <div className="flex gap-3 flex-wrap mt-8">
            <Button variant="ink" size="lg" href="#apply">Apply for certification →</Button>
            <Button variant="ghost-dark" size="lg" href="#pricing">See pricing</Button>
          </div>
        </div>
      </section>

      {/* WHY BRANDS — cream */}
      <section ref={whyRef} className="bg-cream block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">Why brands choose Trustified</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            A badge consumers actually trust.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-12">
            {whyStats.map((s) => (
              <div key={s.value} className={`why-card ${s.bg} rounded-4xl p-7`}>
                <div className="font-display font-extrabold text-ink" style={{ fontSize: 'clamp(56px,7vw,96px)', lineHeight: '0.9', letterSpacing: '-0.04em' }}>
                  {s.value}
                </div>
                <div className="mt-3.5 font-semibold text-ink text-[15px] leading-snug">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CERTIFICATION WORKS — purple */}
      <section ref={howRef} className="bg-purple block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-lime">How certification works</div>
          <h2 className="font-display font-extrabold text-white mt-3.5 max-w-[20ch] text-h2">
            You apply. We do the rest — anonymously.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {certSteps.map((s) => (
              <div key={s.n} className="cert-step bg-white/[0.08] border border-white/[0.16] rounded-4xl p-7 min-h-[220px] flex flex-col justify-between">
                <div className="font-display font-extrabold text-[28px] text-lime">{s.n}</div>
                <div>
                  <h3 className="font-display font-extrabold text-[22px] text-white tracking-[-0.015em] leading-[1.1] m-0">{s.heading}</h3>
                  <p className="text-[14px] text-white/[0.78] mt-3 leading-relaxed m-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET — lime */}
      <section ref={getsRef} className="bg-lime block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">What certification includes</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Six things you actually use.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {whatYouGet.map((item) => (
              <div key={item.heading} className="get-card bg-white rounded-4xl p-7 min-h-[200px] flex flex-col justify-between">
                <div>{item.badge}</div>
                <div>
                  <h3 className="font-display font-extrabold text-[22px] text-ink tracking-[-0.015em] leading-[1.1] m-0">{item.heading}</h3>
                  <p className="text-[14px] text-gray-700 mt-2 leading-relaxed m-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING — cream */}
      <section id="pricing" ref={pricingRef} className="bg-cream block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">Pricing</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Two tiers. No hidden fees.
          </h2>
          <p className="text-lede text-ink mt-4 max-w-[60ch]">
            All prices include the lab fee, anonymous purchase, video documentation, and publication.
            GST extra.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-12">
            {/* Standard */}
            <div className="price-card bg-white rounded-5xl p-10 relative">
              <div className="text-eyebrow text-ink">Standard</div>
              <h3 className="font-display font-extrabold text-[28px] text-ink tracking-[-0.02em] mt-2 m-0">
                7-Level Certification
              </h3>
              <div className="font-display font-extrabold text-ink mt-4 leading-[0.9]" style={{ fontSize: 'clamp(56px,6vw,80px)', letterSpacing: '-0.04em' }}>
                ₹85k<span className="text-[0.4em] text-gray-500 font-semibold">/SKU</span>
              </div>
              <div className="text-[13px] text-gray-500 mt-1">+ ₹35k re-test every 6 months</div>
              <ul className="list-none p-0 mt-6 mb-8 grid gap-3 text-[14px]">
                {['Full FSSAI panel + heavy metals + amino spiking', 'Trustified Certified badge for packaging', 'Dedicated brand profile page', 'YouTube unboxing & review', '14-day result turnaround'].map((item) => (
                  <li key={item} className="flex gap-2.5 items-start"><span className="text-pass font-extrabold">✓</span>{item}</li>
                ))}
              </ul>
              <Button variant="ink" size="lg" href="#apply">Apply for Standard →</Button>
            </div>

            {/* Gold */}
            <div className="price-card bg-ink rounded-5xl p-10 relative">
              <div className="absolute -top-3 right-6 bg-lime text-ink px-3.5 py-1.5 rounded-pill text-[11px] font-extrabold tracking-[0.12em] uppercase">
                Most chosen
              </div>
              <div className="text-eyebrow text-lime">Gold</div>
              <h3 className="font-display font-extrabold text-[28px] text-white tracking-[-0.02em] mt-2 m-0">
                8-Level WADA Certification
              </h3>
              <div className="font-display font-extrabold text-white mt-4 leading-[0.9]" style={{ fontSize: 'clamp(56px,6vw,80px)', letterSpacing: '-0.04em' }}>
                ₹1.4L<span className="text-[0.4em] text-white/50 font-semibold">/SKU</span>
              </div>
              <div className="text-[13px] text-white/50 mt-1">+ ₹65k re-test every 12 months</div>
              <ul className="list-none p-0 mt-6 mb-8 grid gap-3 text-[14px] text-white">
                {['Everything in Standard, plus —', 'WADA-compliant 19-substance doping screen', 'Gold tier badge (athlete-grade)', 'Distribution to gym & sports retailers', 'Annual re-testing (vs 6-month)'].map((item) => (
                  <li key={item} className="flex gap-2.5 items-start"><span className="text-lime font-extrabold">✓</span>{item}</li>
                ))}
              </ul>
              <Button variant="lime" size="lg" href="#apply">Apply for Gold →</Button>
            </div>
          </div>
        </div>
      </section>

      {/* NON-NEGOTIABLES — mustard */}
      <section className="bg-mustard block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">Non-negotiable terms</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[20ch] text-h2">
            Three terms that aren&apos;t on the table.
          </h2>
          <p className="text-lede text-ink mt-4 max-w-[60ch]">
            If you can&apos;t accept these, certification isn&apos;t for you. We&apos;d rather lose
            your business than the consumer&apos;s trust.
          </p>
          <Accordion items={nonNegotiables} className="mt-8" />
        </div>
      </section>

      {/* APPLICATION FORM — pink */}
      <section id="apply" className="bg-pink block-pad">
        <div className="wrap">
          <div className="text-eyebrow text-ink">Application</div>
          <h2 className="font-display font-extrabold text-ink mt-3.5 max-w-[18ch] text-h2">
            Tell us what you want tested.
          </h2>
          <ApplicationForm />
        </div>
      </section>

      {/* CHALLENGE A RESULT — ink */}
      <section id="challenge" className="bg-ink block-pad">
        <div className="wrap flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 flex-wrap">
          <div>
            <div className="text-eyebrow text-lime">Challenge a result</div>
            <h2 className="font-display font-extrabold text-white mt-3.5 max-w-[20ch] text-h2">
              Disagree with a published finding?
            </h2>
            <p className="text-lede text-white/[0.78] mt-3.5 max-w-[50ch]">
              Brands can dispute a published result by funding an independent re-test at a different
              NABL-accredited lab. Both reports become public.
            </p>
          </div>
          <Button variant="lime" size="lg" href="#">Read the challenge process →</Button>
        </div>
      </section>
    </>
  )
}
