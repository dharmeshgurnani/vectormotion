import { articles } from '@/lib/articles';
import { absoluteUrl, site } from '@/lib/site';
import { useCases } from '@/lib/use-cases';

const graph = [
  {
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: site.name,
    url: site.url,
    logo: absoluteUrl(site.ogImage),
  },
  {
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { '@id': absoluteUrl('/#organization') },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'ReadAction',
      target: [absoluteUrl('/docs'), absoluteUrl('/templates'), absoluteUrl('/articles'), absoluteUrl('/use-cases')],
    },
  },
  {
    '@type': 'SoftwareApplication',
    '@id': absoluteUrl('/#software'),
    name: site.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    url: site.url,
    description: site.description,
    license: 'https://opensource.org/license/mit',
    isAccessibleForFree: true,
  },
  {
    '@type': 'ItemList',
    '@id': absoluteUrl('/articles#itemlist'),
    name: 'VectorMotion dashboard articles',
    itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(`/articles/${article.slug}`),
      name: article.title,
      description: article.description,
    })),
  },
  {
    '@type': 'ItemList',
    '@id': absoluteUrl('/use-cases#itemlist'),
    name: 'VectorMotion use cases',
    itemListElement: useCases.map((useCase, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(`/use-cases/${useCase.slug}`),
      name: useCase.title,
      description: useCase.description,
    })),
  },
];

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        }),
      }}
    />
  );
}
