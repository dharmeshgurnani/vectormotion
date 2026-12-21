import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { articles } from '@/lib/articles';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Articles — VectorMotion',
  description:
    'Practical articles about AI-ready React dashboard blocks, finance dashboards, SaaS admin panels, and animated dashboard components.',
  alternates: {
    canonical: '/articles',
  },
};

export default function ArticlesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'VectorMotion Articles',
    description: metadata.description,
    url: absoluteUrl('/articles'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/articles/${article.slug}`),
        name: article.title,
        description: article.description,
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
          VectorMotion Articles
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl dark:text-zinc-100">
          Practical guides for shipping better dashboards.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          SEO-friendly, builder-focused articles about AI-ready dashboard UI, React finance components,
          animated SaaS admin panels, and using VectorMotion to move faster.
        </p>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="flex min-h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="mb-5 flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span>{article.category}</span>
              <span>{article.readingTime}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {article.title}
            </h2>
            <p className="mt-4 flex-1 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              {article.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {article.keywords.slice(0, 2).map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                >
                  {keyword}
                </span>
              ))}
            </div>
            <Link
              href={`/articles/${article.slug}`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100"
            >
              Read article <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
