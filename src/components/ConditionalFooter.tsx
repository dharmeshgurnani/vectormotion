'use client';

import { usePathname } from 'next/navigation';
import { Footer } from './Footer';

export function ConditionalFooter() {
    const pathname = usePathname();

    // Hide footer on template detail pages (e.g., /templates/finance-dashboard)
    // but keep it on the templates listing page (/templates)
    const isTemplateDetailPage = pathname?.startsWith('/templates/') && pathname !== '/templates';

    // Hide global footer on /docs — footer is rendered inside the docs layout instead
    const isDocsPage = pathname?.startsWith('/docs');

    if (isTemplateDetailPage || isDocsPage) {
        return null;
    }

    return <Footer />;
}
