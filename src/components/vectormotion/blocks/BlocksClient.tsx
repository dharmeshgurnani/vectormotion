"use client"
import React from 'react';
import Link from 'next/link';
import { blocksdict } from '@/components/vectormotion/util/vector-motion-block';
import { withCardDensity } from '@/components/vectormotion/blocks/with-card-density';
import { getBlockDocsHref } from '@/lib/block-slugs';

type Props = { group: string };

export default function BlocksClient({ group }: Props) {
  const normalized = (group || '').toLowerCase();
  const groupDict = blocksdict[normalized];
  const bids = groupDict ? Object.keys(groupDict) : [];

  if (!groupDict) {
    return (
      <div className="p-4 rounded-md bg-yellow-50 text-yellow-800">
        Unknown block group: {normalized}. Try one of: {Object.keys(blocksdict).join(', ')}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {bids.map((bid) => {
        const BlockComponent = groupDict[bid] as React.ComponentType<any> | undefined;
        if (!BlockComponent) return null;
        const DensityBlock = withCardDensity(BlockComponent, bid);
        const href = getBlockDocsHref(normalized, bid);

        return (
          <div key={bid} className="h-full">
            <Link href={href} className="block h-full hover:opacity-95">
              <DensityBlock isInteractive={true} className="w-full h-full min-h-[360px]" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
