import type { Metadata } from 'next'
import ResultsContent from './ResultsContent'

export const metadata: Metadata = {
  title: 'Results Database — Trustified',
  description:
    'Search 200+ supplement test results. Filter by pass, fail, gold, category, and brand.',
}

export default function ResultsPage() {
  return <ResultsContent />
}
