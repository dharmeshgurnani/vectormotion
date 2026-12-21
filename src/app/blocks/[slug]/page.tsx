import React from 'react';
import BlocksClient from '@/components/vectormotion/blocks/BlocksClient';

interface PageProps {
  params: any; // Next may provide `params` as a Promise in Server Components
}

// `BlocksClient` is a client component (contains "use client"). Importing
// it directly from a Server Component is supported by Next.js and avoids
// using `ssr: false` which isn't allowed in Server Components.

export default async function BlocksPage({ params }: PageProps) {
  const resolved = await params;
  const slug = resolved?.slug ?? '';
  const group = (slug || '').toLowerCase();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Blocks: {group || 'unknown'}</h1>
      <BlocksClient group={group} />
    </div>
  );
}
