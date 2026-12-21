import type { ReactNode } from "react";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function LegalPage({ eyebrow, title, description, children }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-background px-6 py-20">
      <article className="mx-auto max-w-4xl">
        <div className="mb-10 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">{title}</h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">{description}</p>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">Last updated: December 21, 2026</p>
        </div>

        <div className="prose prose-zinc max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-zinc-900 dark:prose-a:text-zinc-100 prose-p:leading-7 prose-li:leading-7">
          {children}
        </div>

      </article>
    </main>
  );
}
