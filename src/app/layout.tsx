import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import { AnalyticsScripts } from '../components/AnalyticsScripts';
import { Footer } from '../components/Footer';
import { AnalyticsRouteTracker } from '../components/AnalyticsRouteTracker';
import { StructuredData } from '../components/StructuredData';
import { site, siteUrl } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'VectorMotion - Animated React Components for Dashboards',
    template: '%s | VectorMotion',
  },
  description: site.description,
  keywords: [
    'react components',
    'dashboard components',
    'animated components',
    'motion components',
    'recharts',
    'data visualization',
    'finance dashboard',
    'ai ml dashboard',
    'healthcare dashboard',
  ],
  authors: [{ name: 'VectorMotion' }],
  creator: 'VectorMotion',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'VectorMotion - Animated React Components for Dashboards',
    description: site.description,
    siteName: 'VectorMotion',
    images: [
      {
        url: '/images/seo/vm-og.png',
        width: 1200,
        height: 630,
        alt: 'VectorMotion - Animated Dashboard Components',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VectorMotion - Animated React Components for Dashboards',
    description: site.description,
    images: ['/images/seo/vm-og.png'],
    creator: '@vectormotion',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import { ConditionalFooter } from '../components/ConditionalFooter';

import { ThemeProvider } from "next-themes";


export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <head>
        <AnalyticsScripts />
        <StructuredData />
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="llms-full.txt" href="/llms-full.txt" />
      </head>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <RootProvider>
            <AnalyticsRouteTracker />
            {children}
          </RootProvider>
        </ThemeProvider>
        <ConditionalFooter />
      </body>
    </html>
  );
}
