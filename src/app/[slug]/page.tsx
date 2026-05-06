import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const title = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
  return { title: `${title} — Trustified` }
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params
  return (
    <main className="wrap block-pad">
      <h1 className="font-display font-extrabold text-h1">
        {slug}
      </h1>
      <p className="text-lede mt-6 text-gray-500">This page is coming soon.</p>
    </main>
  )
}
