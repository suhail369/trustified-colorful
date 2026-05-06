import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const title = params.slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
  return { title: `${title} — Trustified` }
}

export default function SlugPage({ params }: Props) {
  return (
    <main className="wrap block-pad">
      <h1 className="font-display font-extrabold text-h1">
        {params.slug}
      </h1>
      <p className="text-lede mt-6 text-gray-500">This page is coming soon.</p>
    </main>
  )
}
