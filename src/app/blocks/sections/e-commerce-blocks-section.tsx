import React from "react";
import Link from "next/link";
import { DailySalesCard } from "@/components/vectormotion/blocks/e-commerce/daily-sales-card";
import { RevenueAnalyticsCard } from "@/components/vectormotion/blocks/e-commerce/revenue-analytics-card";
import { ConversionRateCard } from "@/components/vectormotion/blocks/e-commerce/conversion-rate-card";
import { CustomerLifetimeValueCard } from "@/components/vectormotion/blocks/e-commerce/customer-lifetime-value-card";
import { CartAbandonmentCard } from "@/components/vectormotion/blocks/e-commerce/cart-abandonment-card";
import { ViewAllCard } from "@/components/vectormotion/blocks/view-all-card";

export const ECommerceBlocksSection: React.FC = () => {
    return (
        <section className="w-full">
            <div className="flex gap-6 py-6 w-full border-b-2 justify-between">
                <h2 className="text-2xl">E-Commerce</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                <Link href="/docs/e-commerce/daily-sales-card">
                    <DailySalesCard className="w-full h-90" />
                </Link>
                <Link href="/docs/e-commerce/revenue-analytics-card">
                    <RevenueAnalyticsCard className="w-full h-90" />
                </Link>
                <Link href="/docs/e-commerce/conversion-rate-card">
                    <ConversionRateCard className="w-full h-90" />
                </Link>
                <Link href="/docs/e-commerce/customer-lifetime-value-card">
                    <CustomerLifetimeValueCard className="w-full h-90" />
                </Link>
                <Link href="/docs/e-commerce/cart-abandonment-card">
                    <CartAbandonmentCard className="w-full h-90" />
                </Link>
                <ViewAllCard
                    className="w-full h-90"
                    industry="E-Commerce"
                    docsLink="/blocks/e-commerce"
                />
            </div>
        </section>
    );
};
