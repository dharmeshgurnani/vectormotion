'use client';

import { useEffect } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import clarity from '@microsoft/clarity';

// Analytics are off unless these are set, so forks never report to someone else's account.
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

export function AnalyticsScripts() {
  useEffect(() => {
    if (clarityId) clarity.init(clarityId);
  }, []);

  return gaId ? <GoogleAnalytics gaId={gaId} /> : null;
}
