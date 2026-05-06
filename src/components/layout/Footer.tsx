import Link from 'next/link'

const platform = [
  { label: 'All Results', href: '/results' },
  { label: 'Passed', href: '/results?status=pass' },
  { label: 'Failed', href: '/results?status=fail' },
  { label: 'Gold Certified', href: '/results?cert=gold' },
]

const company = [
  { label: 'About', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Careers', href: '/careers' },
]

const connect = [
  { label: 'YouTube', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter / X', href: '#' },
  { label: 'hello@trustified.in', href: 'mailto:hello@trustified.in' },
]

const legal = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Disclaimer', href: '#' },
  { label: 'Challenge a Result', href: '/for-brands#challenge' },
]

function FooterCol({ heading, links }: { heading: string; links: typeof platform }) {
  return (
    <div>
      <h5 className="text-white text-[12px] font-bold tracking-eyebrow uppercase mb-4">
        {heading}
      </h5>
      <ul className="flex flex-col gap-2.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-[14px] text-white/[0.78] hover:text-lime transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white/[0.78] pt-20 pb-10">
      <div className="wrap">
        {/* Columns */}
        <div className="grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* Brand column */}
          <div>
            <div className="font-display font-extrabold text-[28px] tracking-[-0.03em] text-white">
              Trustified<span className="text-magenta">.</span>
            </div>
            <p className="max-w-[280px] mt-3.5 mb-5 text-[14px] leading-relaxed">
              India&apos;s first 100% blind-testing certification platform for supplements and food.
            </p>
            <div className="flex gap-2 flex-wrap">
              <Link
                href="/app"
                className="bg-lime text-ink rounded-pill px-[18px] py-2.5 text-[13px] font-bold hover:bg-lime-dark transition-colors"
              >
                App Store
              </Link>
              <Link
                href="/app"
                className="bg-lime text-ink rounded-pill px-[18px] py-2.5 text-[13px] font-bold hover:bg-lime-dark transition-colors"
              >
                Google Play
              </Link>
            </div>
          </div>

          <FooterCol heading="Platform" links={platform} />
          <FooterCol heading="Company" links={company} />
          <FooterCol heading="Connect" links={connect} />
          <FooterCol heading="Legal" links={legal} />
        </div>

        {/* Big wordmark */}
        <div className="mt-20">
          <span className="bigmark font-display font-extrabold text-white block">
            Trustified<span className="text-magenta">.</span>
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-16 pt-6 border-t border-white/10 gap-3 text-[13px]">
          <span>© 2026 Trustified. All rights reserved.</span>
          <span>Tested by Eurofins · NABL accredited · ISO/IEC 17025</span>
        </div>
      </div>
    </footer>
  )
}
