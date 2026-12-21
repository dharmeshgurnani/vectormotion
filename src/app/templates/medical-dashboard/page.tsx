'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
    PatientAdmissionsCard,
    BedOccupancyCard,
    WaitlistCapacityCard,
    EmergencyDeptCard,
    VitalSignsCard,
    MedicalAlertsCard,
    SepsisProtocolCard,
    InfectionControlCard,
    StaffAvailabilityCard,
    AmbulanceStatusCard,
    EquipmentMaintenanceCard,
    SupplyChainCard,
    ReadmissionRateCard,
    PatientSatisfactionCard,
    SurgicalOutcomeCard,
    LengthOfStayCard,
    MaternityWardCard,
    OncologyInfusionCard,
    DialysisCenterCard,
    RemoteMonitoringCard,
    TelemedicineQueueCard,
    UpcomingAppointmentsCard
} from '@/components/vectormotion/blocks/medical'
import {
    Activity,
    LayoutDashboard,
    Stethoscope,
    Calendar,
    Settings,
    User,
    Menu,
    HeartPulse
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { pushGtmEvent } from '@/lib/analytics'
import { AiReadyHeader } from '@/components/templates/AiReadyHeader'
import { repoUrl } from '@/lib/site';

const sourceUrl = `${repoUrl}/blob/main/src/app/templates/medical-dashboard/page.tsx`;

const MEDICAL_PROMPT = `You are building a production-ready React medical/healthcare analytics dashboard.
Use VectorMotion components wherever possible.
Prefer existing VectorMotion medical blocks: patient satisfaction, vital signs,
dialysis center, genetic testing, supply chain, medication error, and
provider productivity cards.
Do not recreate KPI cards, charts, or analytics panels from scratch if a
matching VectorMotion block exists.
Keep the dashboard responsive, accessible, and consistent with clinical UX
conventions.`

export default function MedicalDashboardPage() {
    return (
        <div className="flex min-h-screen bg-zinc-200 dark:bg-zinc-950">
            {/* Sidebar Navigation - Fixed/Sticky */}
            <aside className="hidden lg:flex flex-col w-20 h-screen sticky top-0 left-0">
                <div className="flex items-center justify-center h-20">
                    <div className="w-10 h-10 rounded-sm bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Activity className="w-6 h-6 text-white" />
                    </div>
                </div>

                <nav className="flex-1 flex flex-col gap-4 py-6 align-center items-center justify-center">
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm bg-blue-500/10 text-blue-500 flex items-center justify-center hover:bg-blue-500/20 transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-blue-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Stethoscope className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-blue-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <Calendar className="w-5 h-5" />
                    </button>
                    <button className="hover:cursor-pointer w-12 h-12 rounded-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 hover:bg-blue-500/20 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors">
                        <User className="w-5 h-5" />
                    </button>
                </nav>
            </aside>

            {/* Main Content - Scrollable */}
            <main className="flex-1 h-screen overflow-y-auto">
                <AiReadyHeader
                    template="medical-dashboard"
                    category="medical"
                    headline="AI-ready medical dashboard blocks, structured for safe reuse."
                    subheadline="VectorMotion gives your coding agent ready-made React medical/healthcare dashboard blocks — patient satisfaction, vital signs, dialysis center, genetic testing, supply chain, medication error, provider productivity — so it composes the screen instead of inventing it from scratch."
                    bodyLine="Healthcare products need consistent, accessible UI. These blocks give the agent real starting material so it does not improvise patterns that conflict with clinical UX conventions."
                    aiPrompt={MEDICAL_PROMPT}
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
                                    Medical Overview
                                </h1>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Real-time monitoring of patient care and hospital operations
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden h-10 sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                                <div className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </div>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">System Normal</span>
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

                        {/* Row 1: Key Admissions Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="lg:col-span-2"
                        >
                            <PatientAdmissionsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="lg:col-span-2"
                        >
                            <BedOccupancyCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <EmergencyDeptCard className="h-full" />
                        </motion.div>

                        {/* Row 2: Vitals (Large) & Monitoring */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.25 }}
                            className="md:col-span-2 lg:col-span-2 lg:row-span-2"
                        >
                            <VitalSignsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="lg:col-span-1"
                        >
                            <WaitlistCapacityCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="lg:col-span-1"
                        >
                            <MedicalAlertsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="lg:col-span-1"
                        >
                            <SepsisProtocolCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.45 }}
                            className="lg:col-span-1"
                        >
                            <InfectionControlCard className="h-full" />
                        </motion.div>

                        {/* Row 2.5: More single cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="lg:col-span-1"
                        >
                            <ReadmissionRateCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.55 }}
                            className="lg:col-span-1"
                        >
                            <PatientSatisfactionCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="lg:col-span-1"
                        >
                            <SurgicalOutcomeCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.65 }}
                            className="lg:col-span-1"
                        >
                            <LengthOfStayCard className="h-full" />
                        </motion.div>

                        {/* Row 3: Operations (Wide) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                            className="lg:col-span-2"
                        >
                            <StaffAvailabilityCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.75 }}
                            className="lg:col-span-2"
                        >
                            <AmbulanceStatusCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                            className="lg:col-span-2"
                        >
                            <SupplyChainCard className="h-full" />
                        </motion.div>

                        {/* Row 4: Depts & Misc */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.85 }}
                            className="lg:col-span-2"
                        >
                            <TelemedicineQueueCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                            className="lg:col-span-2"
                        >
                            <UpcomingAppointmentsCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.95 }}
                            className="lg:col-span-2"
                        >
                            <EquipmentMaintenanceCard className="h-full" />
                        </motion.div>

                        {/* Row 5: Remaining Depts */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.0 }}
                            className="lg:col-span-1"
                        >
                            <MaternityWardCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.05 }}
                            className="lg:col-span-1"
                        >
                            <OncologyInfusionCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.1 }}
                            className="lg:col-span-2"
                        >
                            <RemoteMonitoringCard className="h-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 1.15 }}
                            className="lg:col-span-2"
                        >
                            <DialysisCenterCard className="h-full" />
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
                            template: 'medical-dashboard',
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
