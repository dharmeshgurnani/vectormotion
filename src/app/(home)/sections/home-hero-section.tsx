"use client";
import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ModelAccuracyCard } from "@/components/vectormotion/blocks/ai-ml/model-accuracy-card";
import { SearchAnalyticsCard } from "@/components/vectormotion/blocks/e-commerce/search-analytics-card";
import { BurnRateBlock } from "@/components/vectormotion/blocks/finance";
import Link from "next/link";
import { trackCtaClick } from "@/lib/analytics";
import { repoUrl } from "@/lib/site";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px] dark:bg-blue-900"></div>
      <div className="absolute right-0 top-0 -z-10 h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px] dark:bg-blue-900"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            AI-ready React dashboard blocks
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 max-w-5xl"
          >
            Stop burning AI tokens on dashboard UI.
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 max-w-4xl"
          >
            <span className="text-transparent bg-clip-text bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-zinc-400 dark:via-zinc-400 dark:to-zinc-400">
              Point your AI. Ship the dashboard.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            VectorMotion gives Cursor, Claude Code, Codex, and other coding agents
            ready-made React dashboard blocks, so they can compose SaaS screens
            instead of rebuilding KPI cards, charts, tables, and admin layouts
            from scratch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/docs"
              className="font-medium underline cursor-pointer"
              onClick={() => trackCtaClick("browse_blocks", "home_hero", "/docs")}
            >
              <button className="cursor-pointer px-8 py-4 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-zinc-200 dark:shadow-zinc-900/50">
                Browse Blocks <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link
              href={repoUrl}
              className="font-medium underline cursor-pointer"
              onClick={() => trackCtaClick("view_on_github", "home_hero", repoUrl)}
            >
              <button className="cursor-pointer px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-bold text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-zinc-200 dark:shadow-zinc-900/50">
                View on GitHub <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Hero Visual / Tilt Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring" }}
          className="relative mx-auto max-w-7xl perspective-1000"
        >
          <div className="absolute inset-0 bg-linear-to-t from-white top-5 to-transparent dark:from-zinc-950 z-20 pointer-events-none h-full w-full" />

          <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8 opacity-90 grayscale-20 hover:grayscale-0 transition-all duration-700">
            <div className="translate-y-12 md:translate-y-0 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
              >
                Build for AI
              </motion.div>
              <ModelAccuracyCard />
            </div>
            <div className="translate-y-6 md:-translate-y-12 z-10 scale-105 shadow-2xl relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 bg-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
              >
                Build for E-commerce
              </motion.div>
              <SearchAnalyticsCard />
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
              >
                Build for Finance
              </motion.div>
              <BurnRateBlock />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
