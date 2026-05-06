import type { Metadata } from 'next'
import AppContent from './AppContent'

export const metadata: Metadata = {
  title: 'Trustified App — Scan, Check, Shop Safe',
  description:
    'Scan any supplement barcode in store and see its full lab report instantly. 50,000+ downloads. Free forever.',
}

export default function AppPage() {
  return <AppContent />
}
