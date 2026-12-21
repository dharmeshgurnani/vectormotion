'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
    ActiveUsersCard,
    SalesFunnelCard,
    RevenueForecastCard,
    ProductPerformanceCard,
    SalesByRegionCard,
    SocialMediaTrafficCard,
    CartAbandonmentCard,
    ConversionRateCard,
    CustomerAcquisitionCard,
    AverageOrderValueCard,
    TopProductsCard,
    InventoryTurnoverCard,
    ReturnProcessingCard,
    CustomerLifetimeValueCard,
    TrafficSourcesCard,
    SessionDurationCard,
    BounceRateCard,
    OrderVolumeCard,
    ReviewRatingsCard,
    DiscountImpactCard,
    RevenueAnalyticsCard
} from '@/components/vectormotion/blocks/e-commerce'
import {
    LayoutDashboard,
    ShoppingCart,
    Users,
    Package,
    BarChart3,
    Settings,
    Menu
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { pushGtmEvent } from '@/lib/analytics'
import { AiReadyHeader } from '@/components/templates/AiReadyHeader'
import { repoUrl } from '@/lib/site';

const sourceUrl = `${repoUrl}/blob/main/src/app/templates/e-commerce-dashboard/page.tsx`;

const ECOMMERCE_PROMPT = `You are building a production-ready React e-commerce analytics dashboard.
Use VectorMotion components wherever possible.
Prefer existing VectorMotion e-commerce blocks: SKU analytics, refund rate,
order accuracy, return processing, product categories, mobile vs desktop,
inventory turnover, warehouse productivity, and revenue analytics cards.
Do not recreate KPI cards, charts, or analytics panels from scratch if a
matching VectorMotion block exists.
Keep the dashboard responsive, clean, and production-ready.`

export default function EcommerceDashboardPage() {
    return (
        <div className="flex min-h-screen bg-zinc-200 dark:bg-zinc-950">
            {/* Sidebar Navigation - Fixed/Sticky */}
            <aside className="hidden lg:flex flex-col w-20 h-screen sticky top-0 left-0">
                <div className="flex items-center justify-center h-20">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <ShoppingCart className="w-6 h-6 text-white" />
                    </div>
                </div>

                <nav className="flex-1 flex flex-col gap-4 py-6 align-center items-center justify-center">
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center hover:bg-indigo-500/20 transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-indigo-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Package className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-indigo-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Users className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-indigo-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <BarChart3 className="w-5 h-5" />
                    </button>
                </nav>
            </aside>

            {/* Main Content - Scrollable */}
            <main className="flex-1 h-screen overflow-y-auto">
                <AiReadyHeader
                    template="e-commerce-dashboard"
                    category="e-commerce"
                    headline="Stop rebuilding e-commerce dashboards in every AI prompt."
                    subheadline="VectorMotion gives your AI coding agent ready-made React e-commerce dashboard blocks — SKU analytics, refund rate, order accuracy, return processing, product categories, mobile-vs-desktop, inventory turnover — so it composes the screen instead of inventing every card."
                    bodyLine="This template is built so an AI agent can drop it into a store-ops, marketplace, or internal commerce tool with minimal extra code. The blocks cover the patterns most e-commerce teams ask AI for first."
                    aiPrompt={ECOMMERCE_PROMPT}
                />

                {/* Header */}
                <header className="z-10 backdrop-blur-lg">
                    <div className="flex items-center justify-between h-20 px-6 lg:px-8">
                        <div className="flex items-center gap-4">
                            <button className="lg:hidden">
                                <Menu className="w-6 h-6" />
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                                    Store Overview
                                </h1>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Real-time e-commerce performance metrics
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden h-10 sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">Order Updates: ON</span>
                            </div>
                            <ThemeToggle />
                            <button className="hover:cursor-pointer border-zinc-200 dark:border-zinc-800 w-12 h-10 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-emerald-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                                <Settings className="w-5 h-5" />
                            </button>
                            <Link href="/templates" className="hover:cursor-pointer px-4 py-2 h-10 bg-black rounded-sm text-white hover:bg-zinc-800 cursor-pointer dark:bg-white dark:text-black border border-zinc-200 dark:border-zinc-800">
                                Go back
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Dashboard Stats Grid */}
                <div className="p-6 lg:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-2 lg:gap-2 auto-rows-[minmax(200px,auto)]">

                        {/* Row 1: Charts */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-1"
                        >
                            <ActiveUsersCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-1"
                        >
                            <RevenueAnalyticsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-1"
                        >
                            <SalesFunnelCard className="h-full" />
                        </motion.div>

                        {/* Row 2: KPIs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            className="lg:col-span-1"
                        >
                            <OrderVolumeCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="lg:col-span-1"
                        >
                            <ConversionRateCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="lg:col-span-1"
                        >
                            <AverageOrderValueCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="lg:col-span-1"
                        >
                            <BounceRateCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.45 }}
                            className="lg:col-span-2"
                        >
                            <InventoryTurnoverCard className="h-full" />
                        </motion.div>

                        {/* Row 3: Product */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="lg:col-span-2"
                        >
                            <TopProductsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.55 }}
                            className="lg:col-span-2"
                        >
                            <SalesByRegionCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="lg:col-span-2"
                        >
                            <CustomerAcquisitionCard className="h-full" />
                        </motion.div>

                        {/* Row 4: Traffic & Misc */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.65 }}
                            className="lg:col-span-1"
                        >
                            <TrafficSourcesCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            className="lg:col-span-1"
                        >
                            <SocialMediaTrafficCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.75 }}
                            className="lg:col-span-1"
                        >
                            <SessionDurationCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                            className="lg:col-span-1"
                        >
                            <ReviewRatingsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.85 }}
                            className="lg:col-span-1"
                        >
                            <CustomerLifetimeValueCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                            className="lg:col-span-1"
                        >
                            <CartAbandonmentCard className="h-full" />
                        </motion.div>

                        {/* Row 5: Remaining */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.95 }}
                            className="lg:col-span-2"
                        >
                            <ProductPerformanceCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.0 }}
                            className="lg:col-span-2"
                        >
                            <ReturnProcessingCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.05 }}
                            className="lg:col-span-2"
                        >
                            <DiscountImpactCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.1 }}
                            className="lg:col-span-2"
                        >
                            <RevenueForecastCard className="h-full" />
                        </motion.div>

                    </div>
                </div>

                {/* Sticky Get Code Button */}
                <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
                    <div className="absolute inset-x-0 bottom-[-32px] h-32 bg-gradient-to-t from-zinc-200 via-zinc-200/80 to-transparent dark:from-zinc-950 dark:via-zinc-950/80 dark:to-transparent pointer-events-none" />
                    <a
                        href={sourceUrl}
                        target="_top"
                        onClick={() => pushGtmEvent('vm_template_cta_click', {
                            template: 'e-commerce-dashboard',
                            cta: 'get_code',
                            location: 'template_sticky_get_code',
                            destination: sourceUrl,
                        })}
                        className="pointer-events-auto relative flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-full shadow-lg hover:scale-105 transition-transform font-medium"
                    >
                        <span>Get Code</span>
                        <LayoutDashboard className="w-4 h-4" />
                    </a>
                </div>
            </main >
        </div >
    )
}
