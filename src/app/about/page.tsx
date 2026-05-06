import type { Metadata } from 'next'
import AboutContent from './AboutContent'

export const metadata: Metadata = {
  title: 'About — Trustified',
  description:
    "India's first 100% blind-testing certification platform. We buy, we test, we publish — whether the brand pays us or not.",
}

export default function AboutPage() {
  return <AboutContent />
}
