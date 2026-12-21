'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { pushGtmEvent } from '@/lib/analytics';

// Finance Imports
import { BurnRateBlock, EbitdaCard, EsgScoreCard } from '@/components/vectormotion/blocks/finance';

// Medical Imports
import { VitalSignsCard } from '@/components/vectormotion/blocks/medical/vital-signs-card';
import { PatientAdmissionsCard } from '@/components/vectormotion/blocks/medical/patient-admissions-card';
import { LabResultsCard } from '@/components/vectormotion/blocks/medical/lab-results-card';

// Education Imports
import { AttendanceTrackerCard } from '@/components/vectormotion/blocks/education/attendance-tracker-card';
import { GradeOverviewCard } from '@/components/vectormotion/blocks/education/grade-overview-card';
import { QuizResultCard } from '@/components/vectormotion/blocks/education/quiz-result-card';

// AI/ML Imports
import { ModelAccuracyCard } from '@/components/vectormotion/blocks/ai-ml/model-accuracy-card';
import { TrainingProgressCard } from '@/components/vectormotion/blocks/ai-ml/training-progress-card';
import { InferenceLatencyCard } from '@/components/vectormotion/blocks/ai-ml/inference-latency-card';

// E-commerce Imports
import { DailySalesCard } from '@/components/vectormotion/blocks/e-commerce/daily-sales-card';
import { CustomerRetentionCard } from '@/components/vectormotion/blocks/e-commerce/customer-retention-card';
import { OrderVolumeCard } from '@/components/vectormotion/blocks/e-commerce/order-volume-card';

export const IndustryShowcase: React.FC = () => {
  const [activeIndustryIndex, setActiveIndustryIndex] = useState(0);

  const industries = [
    {
      name: "Finance",
      description: "Bank-grade components for fintech, crypto, and personal finance dashboards. Visualize trends, transactions, and portfolio performance with precision.",
      tags: ["Real-time Data", "Currency Formatting", "Secure Layouts"],
      cards: [
        <BurnRateBlock isInteractive={false} key="fin-1" />,
        <EbitdaCard isInteractive={false} key="fin-2" />,
        <EsgScoreCard isInteractive={false} key="fin-3" />
      ]
    },
    {
      name: "Medical",
      description: "Clear visual language for EMRs and patient portals. Monitor vitals, track schedules, and manage hospital resources efficiently.",
      tags: ["Accessible Colors", "Critical Alerts", "Patient Timelines"],
      cards: [
        <VitalSignsCard key="med-1" />,
        <PatientAdmissionsCard key="med-2" />,
        <LabResultsCard key="med-3" />
      ]
    },
    {
      name: "Education",
      description: "Engaging interfaces for LMS and student analytics. Track attendance, grades, and learning progress for students and teachers.",
      tags: ["Gamification", "Progress Tracking", "LMS Ready"],
      cards: [
        <AttendanceTrackerCard key="edu-1" />,
        <GradeOverviewCard key="edu-2" />,
        <QuizResultCard key="edu-3" />
      ]
    },
    {
      name: "AI & ML",
      description: "Advanced visualization for model training and inference. Monitor latency, accuracy, and resource utilization in real-time.",
      tags: ["Training Loops", "Model Metrics", "Drift Detection"],
      cards: [
        <ModelAccuracyCard key="ai-1" />,
        <TrainingProgressCard key="ai-2" />,
        <InferenceLatencyCard key="ai-3" />
      ]
    },
    {
      name: "E-commerce",
      description: "Comprehensive dashboards for online retail and marketplace platforms. Track sales performance, customer behavior, and operational efficiency.",
      tags: ["Sales Analytics", "Customer Insights", "Inventory Management"],
      cards: [
        <DailySalesCard key="ecom-1" />,
        <CustomerRetentionCard key="ecom-2" />,
        <OrderVolumeCard key="ecom-3" />
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndustryIndex((prev) => (prev + 1) % industries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [industries.length]);

  const activeIndustry = industries[activeIndustryIndex];

  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustryIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  {activeIndustry.name}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                  Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-500">{activeIndustry.name}</span>.
                </h2>
                <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {activeIndustry.description}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {activeIndustry.tags.map(tag => (
                    <div key={tag} className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      {tag}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Progress/Navigation Indicators */}
            <div className="flex gap-3 mt-10">
              {industries.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => {
                    setActiveIndustryIndex(i);
                    pushGtmEvent('vm_industry_showcase_click', {
                      industry: industries[i].name,
                      slide_index: i,
                    });
                  }}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === activeIndustryIndex ? 'w-12 bg-zinc-900 dark:bg-zinc-100' : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Animated Cards */}
          <div className="relative h-[500px] flex items-center justify-center lg:justify-end">
             {/* Fade overlay to blend card edges if needed, or just aesthetic */}
             <div className="absolute inset-0 bg-gradient-to-r from-zinc-50 via-transparent to-transparent dark:from-zinc-900 z-10 pointer-events-none" />
             
             <AnimatePresence mode="popLayout">
               <motion.div
                  key={activeIndustryIndex}
                  initial={{ opacity: 0, x: 100, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 150, damping: 20 }}
                  className="relative grid gap-6 w-full max-w-md"
               >
                <div className="transform lg:-translate-x-18 scale-95 opacity-60 blur-[1px] z-10 overflow-hidden rounded-xl">
                     {activeIndustry.cards[0]}
                  </div>
                  <div className="transform lg:translate-x-8 -mt-12 z-20 shadow-2xl overflow-hidden rounded-xl">
                     {activeIndustry.cards[1]}
                  </div>
                  <div className="transform lg:-translate-x-8 -mt-12 scale-95 opacity-60 blur-[1px] z-10 overflow-hidden rounded-xl">
                     {activeIndustry.cards[2]}
                  </div>
               </motion.div>
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
