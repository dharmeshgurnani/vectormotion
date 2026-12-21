import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { absoluteUrl } from '@/lib/site';
import { getUseCase, useCases } from '@/lib/use-cases';

type UseCasePageProps = PageProps<'/use-cases/[slug]'>;

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata(props: UseCasePageProps): Promise<Metadata> {
  const params = await props.params;
  const useCase = getUseCase(params.slug);

  if (!useCase) {
    return {
      title: 'Use case not found — VectorMotion',
    };
  }

  return {
    title: `${useCase.title} — VectorMotion`,
    description: useCase.description,
    keywords: [useCase.primaryKeyword, ...useCase.secondaryKeywords],
    alternates: {
      canonical: `/use-cases/${useCase.slug}`,
    },
    openGraph: {
      title: useCase.title,
      description: useCase.description,
      url: absoluteUrl(`/use-cases/${useCase.slug}`),
      type: 'website',
    },
  };
}

export default async function UseCasePage(props: UseCasePageProps) {
  const params = await props.params;
  const useCase = getUseCase(params.slug);

  if (!useCase) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(`/use-cases/${useCase.slug}#webpage`),
        url: absoluteUrl(`/use-cases/${useCase.slug}`),
        name: useCase.title,
        description: useCase.description,
        dateModified: useCase.updatedAt,
        inLanguage: 'en-US',
        mainEntity: { '@id': absoluteUrl(`/use-cases/${useCase.slug}#faq`) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Use Cases', item: absoluteUrl('/use-cases') },
          { '@type': 'ListItem', position: 3, name: useCase.title, item: absoluteUrl(`/use-cases/${useCase.slug}`) },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': absoluteUrl(`/use-cases/${useCase.slug}#faq`),
        mainEntity: useCase.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl">
        <Link
          href="/use-cases"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" /> Back to use cases
        </Link>

        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            {useCase.primaryKeyword}
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 md:text-6xl dark:text-zinc-100">
            {useCase.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-zinc-600 dark:text-zinc-400">
            {useCase.hero}
          </p>
          <p className="mt-5 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            For: {useCase.audience}
          </p>
        </header>

        <section className="mt-12 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Why this page exists
          </h2>
          <ul className="mt-5 space-y-4 text-zinc-600 dark:text-zinc-400">
            {useCase.pains.map((pain) => (
              <li key={pain} className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-zinc-900 dark:text-zinc-100" />
                <span>{pain}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Relevant VectorMotion entry points
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {useCase.blocks.map((block) => (
              <Link
                key={block.href}
                href={block.href}
                className="rounded-2xl border border-zinc-200 p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800"
              >
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{block.name}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{block.reason}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Minimal buyer workflow
          </h2>
          <ol className="mt-5 space-y-4 text-zinc-600 dark:text-zinc-400">
            {useCase.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">FAQ</h2>
          <div className="mt-5 space-y-4">
            {useCase.faq.map((item) => (
              <details key={item.question} className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
                <summary className="cursor-pointer font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.question}
                </summary>
                <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-zinc-200 bg-zinc-900 p-8 text-white dark:border-zinc-800">
          <h2 className="text-2xl font-bold tracking-tight">Evaluate before you overbuild.</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            This is not a new feature surface. It is a direct buying path: understand the use case,
            inspect the relevant blocks, and pay only when the saved build time is clear.
          </p>
          <Link
            href={useCase.cta.href}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:scale-[1.02] active:scale-95"
          >
            {useCase.cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </article>
    </main>
  );
}
