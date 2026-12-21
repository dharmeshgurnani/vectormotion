'use client';

import Link from 'next/link';
import { pushGtmEvent } from '@/lib/analytics';

export function ArticleCtaLink({ href, label, slug }: { href: string; label: string; slug: string }) {
  return (
    <Link
      href={href}
      onClick={() => pushGtmEvent('vm_article_cta_click', {
        article_slug: slug,
        cta: label,
        destination: href,
      })}
      className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
    >
      {label}
    </Link>
  );
}
