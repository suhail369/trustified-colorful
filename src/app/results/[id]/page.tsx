import type { Metadata } from 'next'
import ProductContent from './ProductContent'

export const metadata: Metadata = {
  title: 'Biozyme Performance Whey — Test Report — Trustified',
  description:
    'Full lab report: MuscleBlaze Biozyme Performance Whey, 1kg. Tested March 2026. 7-Level certified. Pass.',
}

export default function ProductPage() {
  return <ProductContent />
}
