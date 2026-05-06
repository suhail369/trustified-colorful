import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import GSAPProvider from '@/providers/GSAPProvider'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Trustified — Is your supplement actually safe?',
  description:
    "India's first blind-testing certification platform. Search any protein, creatine, honey or vitamin — get real lab results from the only platform that buys, tests, and publishes everything itself.",
  keywords: ['supplement testing', 'protein powder safety', 'FSSAI', 'blind testing', 'India supplements'],
  openGraph: {
    title: 'Trustified — Is your supplement actually safe?',
    description:
      "India's first blind-testing certification platform. 200+ products tested. 42% failure rate. 100% published.",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-paper text-ink antialiased">
        <GSAPProvider>
          <Header />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </GSAPProvider>
      </body>
    </html>
  )
}
