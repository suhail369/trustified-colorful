import type { Metadata } from 'next'
import ForBrandsContent from './ForBrandsContent'

export const metadata: Metadata = {
  title: 'For Brands — Get Trustified Certified',
  description:
    "Get Trustified-certified. We buy your product anonymously, test it independently, publish results — pass or fail. The badge consumers actually believe.",
}

export default function ForBrandsPage() {
  return <ForBrandsContent />
}
