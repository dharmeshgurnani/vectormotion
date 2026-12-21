import { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { articles } from '@/lib/articles';
import { siteUrl } from '@/lib/site';
import { useCases } from '@/lib/use-cases';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = siteUrl;
    const currentDate = new Date().toISOString();

    // Static routes
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: currentDate,
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/blocks`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/templates`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/templates/finance-dashboard`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/articles`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/use-cases`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.88,
        },
        {
            url: `${baseUrl}/llms.txt`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/llms-full.txt`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.6,
        },
    ];

    const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
        url: `${baseUrl}/articles/${article.slug}`,
        lastModified: article.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.82,
    }));

    const useCaseRoutes: MetadataRoute.Sitemap = useCases.map((useCase) => ({
        url: `${baseUrl}/use-cases/${useCase.slug}`,
        lastModified: useCase.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.84,
    }));

    const blockRoutes: MetadataRoute.Sitemap = ['finance', 'ai-ml', 'education', 'medical', 'e-commerce'].map((industry) => ({
        url: `${baseUrl}/blocks/${industry}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    // Fumadocs documentation routes
    const docsPages = source.getPages();
    const docsRoutes: MetadataRoute.Sitemap = docsPages.map((page) => ({
        url: `${baseUrl}${page.url}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    // Combine all routes
    return [...staticRoutes, ...articleRoutes, ...useCaseRoutes, ...blockRoutes, ...docsRoutes];
}
