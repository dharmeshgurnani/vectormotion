import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { absoluteUrl } from '@/lib/site';
import { useCases } from '@/lib/use-cases';

export const metadata: Metadata = {
  title: 'Use Cases — VectorMotion',
  description:
    'Focused VectorMotion use cases for AI dashboard blocks, React finance dashboards, admin panels, Cursor workflows, and shadcn dashboard blocks.',
  alternates: {
    canonical: '/use-cases',
  },
};

export default function UseCasesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'VectorMotion Use Cases',
    description: metadata.description,
    url: absoluteUrl('/use-cases'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: useCases.map((useCase, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/use-cases/${useCase.slug}`),
        name: useCase.title,
        description: useCase.description,
      })),
    },
  };

  return (
    <main className="min-h-screen px-6 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Use cases
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl dark:text-zinc-100">
          Find the dashboard blocks that save real build time.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          These pages are built for high-intent discovery: buyers searching for dashboard UI they can
          evaluate quickly, wire into real products, and decide if VectorMotion saves enough time to buy.
        </p>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {useCases.map((useCase) => (
          <article
            key={useCase.slug}
            className="flex min-h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              {useCase.primaryKeyword}
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {useCase.title}
            </h2>
            <p className="mt-4 flex-1 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              {useCase.description}
            </p>
            <Link
              href={`/use-cases/${useCase.slug}`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100"
            >
              Open use case <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
