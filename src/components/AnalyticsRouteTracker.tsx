'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { pushGtmEvent } from '@/lib/analytics';

export function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;

    lastPath.current = pathname;

    pushGtmEvent('vm_page_view', {
      page_title: document.title,
      search: window.location.search || undefined,
      referrer: document.referrer || undefined,
    });
  }, [pathname]);

  return null;
}
