import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ArticleAnalytics } from '@/components/ArticleAnalytics';
import { ArticleCtaLink } from '@/components/ArticleCtaLink';
import { articles, getArticle } from '@/lib/articles';
import { absoluteUrl } from '@/lib/site';

type ArticlePageProps = PageProps<'/articles/[slug]'>;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: ArticlePageProps): Promise<Metadata> {
  const params = await props.params;
  const article = getArticle(params.slug);

  if (!article) {
    return {
      title: 'Article not found — VectorMotion',
    };
  }

  return {
    title: `${article.title} — VectorMotion`,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      url: absoluteUrl(`/articles/${article.slug}`),
    },
  };
}

export default async function ArticlePage(props: ArticlePageProps) {
  const params = await props.params;
  const article = getArticle(params.slug);

  if (!article) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: 'VectorMotion',
    },
    publisher: {
      '@type': 'Organization',
      name: 'VectorMotion',
    },
    mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
    image: absoluteUrl('/images/seo/vm-og.png'),
    keywords: article.keywords.join(', '),
  };

  return (
    <main className="min-h-screen px-6 py-16">
      <ArticleAnalytics slug={article.slug} title={article.title} category={article.category} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl">
        <Link
          href="/articles"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" /> Back to articles
        </Link>

        <header>
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <span>{article.category}</span>
            <span>•</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span>•</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl dark:text-zinc-100">
            {article.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-zinc-600 dark:text-zinc-400">
            {article.hero}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {article.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
              >
                {keyword}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-12 space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-5 text-base leading-8 text-zinc-600 dark:text-zinc-400">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-14 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Ship the dashboard faster.
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            VectorMotion gives AI coding agents and human builders ready-made animated React dashboard blocks
            for product surfaces that need to look finished quickly.
          </p>
          <div className="mt-6">
            <ArticleCtaLink href={article.cta.href} label={article.cta.label} slug={article.slug} />
          </div>
        </section>
      </article>
    </main>
  );
}
