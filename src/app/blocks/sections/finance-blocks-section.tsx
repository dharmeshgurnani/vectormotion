import React from "react";
import Link from "next/link";
import {
  BurnRateBlock,
  CashFlowCard,
  MRRCard,
  RevenueStreamsCard,
  PortfolioCard,
} from "@/components/vectormotion/blocks/finance";
import { ViewAllCard } from "@/components/vectormotion/blocks/view-all-card";

export const FinanceBlockSection: React.FC = () => {
  return (
    <section className="w-full">
      <div className="flex gap-6 py-6 w-full border-b-2 justify-between">
        <h2 className="text-2xl">Finance</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        <Link href="/docs/finance/finance-burn-rate">
          <BurnRateBlock className="w-full h-90" />
        </Link>
        <Link href="/docs/finance/finance-cash-flow-card">
          <CashFlowCard className="w-full h-90" />
        </Link>
        <Link href="/docs/finance/finance-mrr-card">
          <MRRCard className="w-full h-90" />
        </Link>
        <Link href="/docs/finance/finance-revenue-streams-card">
          <RevenueStreamsCard className="w-full h-90" />
        </Link>
        <Link href="/docs/finance/finance-portfolio-card">
          <PortfolioCard className="w-full h-90" />
        </Link>
        <ViewAllCard
          className="w-full h-90"
          industry="Finance"
          docsLink="/blocks/finance"
        />
      </div>
    </section>
  );
}
