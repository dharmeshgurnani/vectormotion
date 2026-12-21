'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
    ActiveModelCard,
    ModelAccuracyCard,
    InferenceLatencyCard,
    ApiVolumeCard,
    DataDriftCard,
    TrainingProgressCard,
    ConfusionMatrixCard,
    DeploymentStatusCard,
    ErrorLogCard,
    HardwareUtilCard,
    PredictionDistCard,
    RetrainingScheduleCard,
    RocAucCard,
    ValidationScoreCard,
    AlgorithmStatusCard,
    AuditTrailCard,
    DataQualityCard,
    DatasetVersionCard,
    ExperimentTrackerCard,
    FeatureImportanceCard,
    GroundTruthCard,
    HyperparameterCard,
    InferenceFeedCard,
    RetryCountCard,
    SensitivityCard
} from '@/components/vectormotion/blocks/ai-ml'
import {
    BrainCircuit,
    LayoutDashboard,
    Server,
    Database,
    GitBranch,
    Settings,
    Menu,
    Activity
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { pushGtmEvent } from '@/lib/analytics'
import { AiReadyHeader } from '@/components/templates/AiReadyHeader'
import { repoUrl } from '@/lib/site';

const sourceUrl = `${repoUrl}/blob/main/src/app/templates/ai-ml-dashboard/page.tsx`;

const AIML_PROMPT = `You are building an AI/ML monitoring or model analytics dashboard.
Use VectorMotion components wherever possible.
Prefer existing VectorMotion AI/ML blocks: model accuracy, inference latency,
confusion matrix, experiment tracker, training progress, retraining schedule,
prediction distribution, dataset version, error log, and active model cards.
Do not recreate KPI cards, charts, or analytics panels from scratch if a
matching VectorMotion block exists.
Keep the dashboard responsive and production-ready.`

export default function AiMlDashboardPage() {
    return (
        <div className="flex min-h-screen bg-zinc-200 dark:bg-zinc-950">
            {/* Sidebar Navigation - Fixed/Sticky */}
            <aside className="hidden lg:flex flex-col w-20 h-screen sticky top-0 left-0">
                <div className="flex items-center justify-center h-20">
                    <div className="w-10 h-10 rounded-sm bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
                        <BrainCircuit className="w-6 h-6 text-white" />
                    </div>
                </div>

                <nav className="flex-1 flex flex-col gap-4 py-6 align-center items-center justify-center">
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm bg-rose-500/10 text-rose-500 flex items-center justify-center hover:bg-rose-500/20 transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-rose-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Server className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-rose-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Database className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-rose-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <GitBranch className="w-5 h-5" />
                    </button>
                </nav>
            </aside>

            {/* Main Content - Scrollable */}
            <main className="flex-1 h-screen overflow-y-auto">
                <AiReadyHeader
                    template="ai-ml-dashboard"
                    category="AI/ML"
                    headline="Point your AI at VectorMotion. Ship AI/ML dashboards faster."
                    subheadline="VectorMotion gives your coding agent ready-made AI/ML dashboard blocks — model accuracy, inference latency, confusion matrix, experiment tracker, training progress, retraining schedule, prediction distribution — so it does not waste tokens re-deriving them."
                    bodyLine="AI/ML teams keep asking AI to build the same model-monitoring UI. VectorMotion standardizes the blocks so the agent composes them instead of inventing them per project."
                    aiPrompt={AIML_PROMPT}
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
                                    AI Command Center
                                </h1>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Machine learning model monitoring and operations
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden h-10 sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">All Systems Operational</span>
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

                {/* Bento Grid Dashboard */}
                <div className="p-6 lg:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-2 lg:gap-2 auto-rows-[minmax(200px,auto)]">

                        {/* Featured ML Training Card (Large) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="md:col-span-2 lg:col-span-3 lg:row-span-1"
                        >
                            <TrainingProgressCard className="h-full" />
                        </motion.div>

                        {/* Model Health Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="lg:col-span-1"
                        >
                            <ModelAccuracyCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <InferenceLatencyCard className="h-full" />
                        </motion.div>

                        {/* Middle Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            className="lg:col-span-2"
                        >
                            <ActiveModelCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="lg:col-span-1"
                        >
                            <ApiVolumeCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="lg:col-span-1"
                        >
                            <HardwareUtilCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="lg:col-span-2"
                        >
                            <FeatureImportanceCard className="h-full" />
                        </motion.div>

                        {/* Data Monitoring Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.45 }}
                            className="lg:col-span-2"
                        >
                            <DataDriftCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="lg:col-span-1"
                        >
                            <ConfusionMatrixCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.55 }}
                            className="lg:col-span-1"
                        >
                            <RocAucCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="lg:col-span-2"
                        >
                            <PredictionDistCard className="h-full" />
                        </motion.div>

                        {/* Operations & Versioning Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.65 }}
                            className="lg:col-span-2"
                        >
                            <ErrorLogCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            className="lg:col-span-1"
                        >
                            <DeploymentStatusCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.75 }}
                            className="lg:col-span-1"
                        >
                            <DataQualityCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                            className="lg:col-span-2"
                        >
                            <AuditTrailCard className="h-full" />
                        </motion.div>

                        {/* Final Row: Extras */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.85 }}
                            className="lg:col-span-1"
                        >
                            <ValidationScoreCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                            className="lg:col-span-1"
                        >
                            <DatasetVersionCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.95 }}
                            className="lg:col-span-2"
                        >
                            <RetrainingScheduleCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.0 }}
                            className="lg:col-span-1"
                        >
                            <RetryCountCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.05 }}
                            className="lg:col-span-1"
                        >
                            <AlgorithmStatusCard className="h-full" />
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
                            template: 'ai-ml-dashboard',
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
