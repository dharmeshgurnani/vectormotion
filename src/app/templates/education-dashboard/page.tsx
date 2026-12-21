'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
    EnrollmentStatsCard,
    AttendanceTrackerCard,
    ClassAverageCard,
    GraduationRateCard,
    StudentScoreboardCard,
    UpcomingExamsCard,
    HomeworkStatusCard,
    CourseProgressCard,
    LessonCompletionCard,
    LibraryStatsCard,
    ResourceUsageCard,
    CafeteriaStatsCard,
    DormOccupancyCard,
    TransportStatusCard,
    StaffAttendanceCard,
    TeacherEvaluationCard,
    BudgetUtilizationCard,
    TuitionRevenueCard,
    AdmissionsPipelineCard,
    AlumniDonationsCard,
    SafetyAuditCard
} from '@/components/vectormotion/blocks/education'
import {
    GraduationCap,
    LayoutDashboard,
    BookOpen,
    Users,
    School,
    Settings,
    Menu,
    Bus
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { pushGtmEvent } from '@/lib/analytics'
import { AiReadyHeader } from '@/components/templates/AiReadyHeader'
import { repoUrl } from '@/lib/site';

const sourceUrl = `${repoUrl}/blob/main/src/app/templates/education-dashboard/page.tsx`;

const EDUCATION_PROMPT = `You are building a production-ready React education analytics dashboard.
Use VectorMotion components wherever possible.
Prefer existing VectorMotion education blocks: course progress, homework status,
and other learning analytics patterns.
Do not recreate KPI cards, charts, or analytics panels from scratch if a
matching VectorMotion block exists.
Keep the dashboard responsive, accessible, and production-ready.`

export default function EducationDashboardPage() {
    return (
        <div className="flex min-h-screen bg-zinc-200 dark:bg-zinc-950">
            {/* Sidebar Navigation - Fixed/Sticky */}
            <aside className="hidden lg:flex flex-col w-20 h-screen sticky top-0 left-0">
                <div className="flex items-center justify-center h-20">
                    <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                        <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                </div>

                <nav className="flex-1 flex flex-col gap-4 py-6 align-center items-center justify-center">
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center hover:bg-violet-500/20 transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-violet-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <BookOpen className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-violet-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Users className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-violet-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <School className="w-5 h-5" />
                    </button>
                </nav>
            </aside>

            {/* Main Content - Scrollable */}
            <main className="flex-1 h-screen overflow-y-auto">
                <AiReadyHeader
                    template="education-dashboard"
                    category="education"
                    headline="AI-ready education dashboard blocks, not blank prompts."
                    subheadline="VectorMotion gives your coding agent ready-made React education dashboard blocks — course progress, homework status, attendance, learning analytics — so it composes the screen instead of reinventing it for every ed-tech product."
                    bodyLine="Ed-tech teams repeatedly ask AI for the same dashboards. VectorMotion ships the patterns so the agent reuses them and you keep your token/time budget for the parts that actually differ."
                    aiPrompt={EDUCATION_PROMPT}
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
                                    School Admin
                                </h1>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Administration and academic performance dashboard
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden h-10 sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">School in Session</span>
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

                        {/* Row 1: Key Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="lg:col-span-2"
                        >
                            <EnrollmentStatsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="lg:col-span-2"
                        >
                            <AttendanceTrackerCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <ClassAverageCard className="h-full" />
                        </motion.div>

                        {/* Row 2: Learning & Performance */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            className="lg:col-span-1"
                        >
                            <GraduationRateCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="lg:col-span-1"
                        >
                            <UpcomingExamsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="lg:col-span-1"
                        >
                            <HomeworkStatusCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="lg:col-span-1"
                        >
                            <LessonCompletionCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.45 }}
                            className="lg:col-span-2"
                        >
                            <StudentScoreboardCard className="h-full" />
                        </motion.div>

                        {/* Row 3: Campus Ops */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="lg:col-span-1"
                        >
                            <LibraryStatsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.55 }}
                            className="lg:col-span-1"
                        >
                            <TransportStatusCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="lg:col-span-1"
                        >
                            <ResourceUsageCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.65 }}
                            className="lg:col-span-1"
                        >
                            <CafeteriaStatsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            className="lg:col-span-1"
                        >
                            <CourseProgressCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.75 }}
                            className="lg:col-span-1"
                        >
                            <DormOccupancyCard className="h-full" />
                        </motion.div>

                        {/* Row 4: Staff & Admin */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                            className="lg:col-span-2"
                        >
                            <StaffAttendanceCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.85 }}
                            className="lg:col-span-2"
                        >
                            <TeacherEvaluationCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                            className="lg:col-span-2"
                        >
                            <BudgetUtilizationCard className="h-full" />
                        </motion.div>

                        {/* Row 5: Finance & Admissions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.95 }}
                            className="lg:col-span-2"
                        >
                            <TuitionRevenueCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.0 }}
                            className="lg:col-span-2"
                        >
                            <AdmissionsPipelineCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.05 }}
                            className="lg:col-span-1"
                        >
                            <AlumniDonationsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.1 }}
                            className="lg:col-span-1"
                        >
                            <SafetyAuditCard className="h-full" />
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
                            template: 'education-dashboard',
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
