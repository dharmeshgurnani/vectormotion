export const siteUrl = 'https://vectormotion.dharmeshgurnani.com';
export const repoUrl = 'https://github.com/dharmeshgurnani/vectormotion';

export const site = {
  name: 'VectorMotion',
  url: siteUrl,
  description:
    'Free, open-source animated React dashboard blocks for Finance, AI/ML, Healthcare, Education, and E-Commerce.',
  ogImage: '/images/seo/vm-og.png',
  llms: '/llms.txt',
  llmsFull: '/llms-full.txt',
  sitemap: '/sitemap.xml',
};

export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
