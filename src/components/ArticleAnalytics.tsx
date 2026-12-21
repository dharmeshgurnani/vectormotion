'use client';

import { useEffect } from 'react';
import { pushGtmEvent } from '@/lib/analytics';

export function ArticleAnalytics({ slug, title, category }: { slug: string; title: string; category: string }) {
  useEffect(() => {
    pushGtmEvent('vm_article_view', {
      article_slug: slug,
      article_title: title,
      article_category: category,
    });
  }, [category, slug, title]);

  return null;
}
