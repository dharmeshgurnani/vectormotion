'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
    CashFlowCard,
    PortfolioCard,
    TransactionsCard,
    ExpenseBreakdownCard,
    RevenueStreamsCard,
    NetIncomeCard,
    GrossProfitCard,
    ForexCard,
    InvestmentCard,
    SavingsGoalCard,
    CreditScoreCard,
    StockWatchlistCard,
    SubscriptionsCard,
    MRRCard,
    ChurnRateCard,
    BurnRateBlock,
    CACCard,
    LTVCard,
    ROECard,
    ROACard,
    EbitdaCard,
    QuickRatioCard,
    NewsFeedCard,
    RiskHeatmapCard,
} from '@/components/vectormotion/blocks/finance'
import { Home, LayoutDashboard, TrendingUp, Wallet, Settings, User, Menu } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { pushGtmEvent } from '@/lib/analytics'
import { AiReadyHeader } from '@/components/templates/AiReadyHeader'
import { repoUrl } from '@/lib/site';

const sourceUrl = `${repoUrl}/blob/main/src/app/templates/finance-dashboard/page.tsx`;

const FINANCE_PROMPT = `You are building a production-ready React finance dashboard.
Use VectorMotion components wherever possible.
Prefer existing VectorMotion finance blocks: KPI cards, accounts payable,
burn rate, investment, peer comparison, tax estimation, and budget vs actual.
Do not recreate KPI cards, charts, or analytics panels from scratch if a
matching VectorMotion block exists.
Keep the result responsive, clean, and consistent with finance-app conventions.`

export default function FinanceDashboardPage() {
    return (
        <div className="finance-dashboard flex min-h-screen bg-[#f1f3ef] dark:bg-zinc-950">
            {/* Sidebar Navigation - Fixed/Sticky */}
            <aside className="hidden lg:flex flex-col w-20 h-screen sticky top-0 left-0 border-r border-[#dfe4df] dark:border-zinc-800">
                <div className="flex items-center justify-center h-20">
                    <div className="w-10 h-10 rounded-lg bg-[#9fe870] flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                </div>

                <nav className="flex-1 flex flex-col gap-4 py-6 align-center items-center justify-center">
                    <button className="hover:cursor-pointer w-12 h-12 rounded-lg bg-[#9fe870] text-[#163300] flex items-center justify-center hover:bg-[#8cdb60] transition-colors">
                        <Home className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-lg text-[#6f7888] hover:text-[#102047] bg-white/70 hover:bg-[#e8f7df] dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-lg text-[#6f7888] hover:text-[#102047] bg-white/70 hover:bg-[#e8f7df] dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Wallet className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-lg text-[#6f7888] hover:text-[#102047] bg-white/70 hover:bg-[#e8f7df] dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <TrendingUp className="w-5 h-5" />
                    </button>
                </nav>
            </aside>

            {/* Main Content - Scrollable */}
            <main className="flex-1 h-screen overflow-y-auto">
                <AiReadyHeader
                    template="finance-dashboard"
                    category="finance"
                    headline="Stop burning AI tokens building finance dashboards from scratch."
                    subheadline="VectorMotion gives your AI coding agent ready-made React finance dashboard blocks — KPI cards, accounts payable, burn rate, peer comparison, tax estimation — so it composes the screen instead of inventing it."
                    bodyLine="This finance dashboard is one of the highest-traffic templates on VectorMotion. The blocks are structured so Cursor, Claude Code, Codex, or similar coding agents can reuse them across SaaS, internal tools, and client finance panels."
                    aiPrompt={FINANCE_PROMPT}
                />

                {/* Header */}
                <header className="z-10 backdrop-blur-lg">
                    <div className="flex items-center justify-between h-20 px-6 lg:px-8 border-b border-[#dfe4df] dark:border-zinc-800">
                        <div className="flex items-center gap-4">
                            <button className="lg:hidden">
                                <Menu className="w-6 h-6" />
                            </button>
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight text-[#102047] dark:text-zinc-100">
                                    My Workspace
                                </h1>
                                <p className="text-sm text-[#667085] dark:text-zinc-400">
                                    Financial overview · Fri, 31 July 2026
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden h-10 sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-white/70 dark:bg-zinc-800 border border-[#dfe4df] dark:border-zinc-800">
                                <div className="w-2 h-2 rounded-full bg-[#9fe870] animate-pulse"></div>
                                <span className="text-sm text-[#536078] dark:text-zinc-400">Live</span>
                            </div>
                            <ThemeToggle />
                            <button className="hover:cursor-pointer border-[#dfe4df] dark:border-zinc-800 w-12 h-10 rounded-lg text-[#6f7888] hover:text-[#102047] bg-white/70 hover:bg-[#e8f7df] dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                                <Settings className="w-5 h-5" />
                            </button>
                            <Link href="/templates" className="hover:cursor-pointer px-4 py-2 h-10 bg-[#102047] rounded-lg text-white hover:bg-[#1c315c] cursor-pointer border border-[#102047]">
                                Go back to Templates
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Bento Grid Dashboard */}
                <div className="p-5 lg:p-8">
                    <div className="finance-bento grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 auto-rows-[minmax(180px,auto)]">
                        {/* Large featured card - spans 2x2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-1"
                        >
                            <ExpenseBreakdownCard className="h-full" />

                        </motion.div>

                        {/* Medium cards - span 1x1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="lg:col-span-2"
                        >
                            <RevenueStreamsCard className="h-full" />

                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <NetIncomeCard className="h-full" />
                        </motion.div>

                        {/* Wide card - spans 2x1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            className="md:col-span-1 lg:col-span-1"
                        >
                            <GrossProfitCard className="h-full" />

                        </motion.div>



                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="lg:col-span-1"
                        >
                            <CashFlowCard className="h-full" />
                        </motion.div>

                        {/* Tall card - spans 1x2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="lg:col-span-1 lg:row-span-1"
                        >

                            <CreditScoreCard className="h-full" />

                        </motion.div>

                        {/* Wide card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.45 }}
                            className="md:col-span-2 lg:col-span-2"
                        >
                            <TransactionsCard className="h-full" />
                        </motion.div>

                        {/* Medium cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="lg:col-span-1 lg:row-span-1"
                        >

                            <NewsFeedCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.55 }}
                            className="lg:col-span-1"
                        >
                            <ChurnRateCard className="h-full" />

                        </motion.div>

                        {/* Small cards row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.65 }}
                            className="lg:col-span-1"
                        >
                            <EbitdaCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            className="lg:col-span-1"
                        >
                            <LTVCard className="h-full" />

                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.75 }}
                            className="lg:col-span-1"
                        >

                            <CACCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                            className="lg:col-span-2"
                        >
                            <BurnRateBlock className="h-full" />
                        </motion.div>

                        {/* Wide card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.85 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-1"
                        >

                            <ForexCard className="h-full" />

                        </motion.div>

                        {/* Medium cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                            className="lg:col-span-1"
                        >
                            <ROECard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.95 }}
                            className="lg:col-span-1"
                        >
                            <ROACard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.0 }}
                            className="lg:col-span-2"
                        >
                            <PortfolioCard className="h-full" />
                        </motion.div>

                        {/* Remaining cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.05 }}
                            className="md:col-span-2 lg:col-span-2"
                        >
                            <InvestmentCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.1 }}
                            className="lg:col-span-2"
                        >
                            <SavingsGoalCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.15 }}
                            className="lg:col-span-2"
                        >
                            <QuickRatioCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.2 }}
                            className="md:col-span-2 lg:col-span-2"
                        >
                            <SubscriptionsCard className="h-full" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.25 }}
                            className="lg:col-span-1"
                        >
                            <RiskHeatmapCard className="h-full" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.35 }}
                            className="lg:col-span-1"
                        >
                            <MRRCard className="h-full" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.4 }}
                            className="lg:col-span-2"
                        >
                            <StockWatchlistCard className="h-full" />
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
                            template: 'finance-dashboard',
                            cta: 'get_code',
                            location: 'template_sticky_get_code',
                            destination: sourceUrl,
                        })}
                        className="pointer-events-auto relative flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-full shadow-lg hover:scale-105 transition-transform font-medium"
                    >
                        <span>Get Code</span>
                        <TrendingUp className="w-4 h-4" />
                    </a>
                </div>
            </main >
        </div >
    )
}
