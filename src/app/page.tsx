import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Proof from '@/components/sections/Proof'
import Process from '@/components/sections/Process'
import LatestResults from '@/components/sections/LatestResults'
import Categories from '@/components/sections/Categories'
import ForBrands from '@/components/sections/ForBrands'
import AppSection from '@/components/sections/AppSection'

export const metadata: Metadata = {
  title: 'Trustified — Is your supplement actually safe?',
  description:
    "Search any protein, creatine, honey or vitamin. Get real lab results — pass or fail — from India's only platform that buys, tests, and publishes everything itself.",
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Proof />
      <Process />
      <LatestResults />
      <Categories />
      <ForBrands />
      <AppSection />
    </main>
  )
}
