import type { Metadata } from 'next'
import HowItWorksContent from './HowItWorksContent'

export const metadata: Metadata = {
  title: 'How It Works — Trustified',
  description:
    '100% blind. Zero brand influence. We buy every product ourselves, record every step, and test it in an independent NABL lab.',
}

export default function HowItWorksPage() {
  return <HowItWorksContent />
}
