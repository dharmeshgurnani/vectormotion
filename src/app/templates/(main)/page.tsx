'use client'

import React from 'react'
import Link from 'next/link'
import { pushGtmEvent } from '@/lib/analytics'
import {
  ArrowRight,
  TrendingUp,
  Activity,
  ShoppingCart,
  GraduationCap,
  BrainCircuit
} from 'lucide-react'

export default function TemplatesPage() {
  return (
    <main className="flex flex-col min-h-screen overflow-hidden">
      <section className="relative py-20 bg-gradient-to-br from-emerald-50 via-white to-blue-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6">
              Dashboard Templates
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Pre-built, production-ready dashboard templates powered by VectorMotion components
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/blocks"
                onClick={() => pushGtmEvent('vm_template_cta_click', {
                  template: 'templates-index',
                  cta: 'get_all_templates',
                  location: 'templates_index_hero',
                  destination: '/blocks',
                })}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-zinc-100 dark:text-zinc-900"
              >
                Browse all blocks
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Templates - Each dashboard in its own row */}
          <div className="flex flex-col gap-12 mt-12">

            {/* Finance Dashboard Template */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-500/10 p-3 text-emerald-500">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      Finance Dashboard
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Real-time financial analytics and metrics
                    </p>
                  </div>
                </div>
                <Link
                  href="/templates/finance-dashboard"
                  onClick={() => pushGtmEvent('vm_template_open', { template: 'finance-dashboard', location: 'templates_index' })}
                  className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-500"
                >
                  Open Full View
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-zinc-100 dark:bg-zinc-900 h-[800px]">
                <iframe 
                  src="/templates/finance-dashboard" 
                  className="w-full h-full border-0"
                  title="Finance Dashboard"
                />
              </div>
            </div>

            {/* Medical Dashboard Template */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-500/10 p-3 text-blue-500">
                    <Activity className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      Medical Dashboard
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Hospital administration and patient care
                    </p>
                  </div>
                </div>
                <Link
                  href="/templates/medical-dashboard"
                  onClick={() => pushGtmEvent('vm_template_open', { template: 'medical-dashboard', location: 'templates_index' })}
                  className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-500"
                >
                  Open Full View
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-zinc-100 dark:bg-zinc-900 h-[800px]">
                <iframe 
                  src="/templates/medical-dashboard" 
                  className="w-full h-full border-0"
                  title="Medical Dashboard"
                />
              </div>
            </div>

            {/* E-Commerce Dashboard Template */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-500/10 p-3 text-indigo-500">
                    <ShoppingCart className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      Store Dashboard
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      E-commerce analytics and sales tracking
                    </p>
                  </div>
                </div>
                <Link
                  href="/templates/e-commerce-dashboard"
                  onClick={() => pushGtmEvent('vm_template_open', { template: 'e-commerce-dashboard', location: 'templates_index' })}
                  className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Open Full View
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-zinc-100 dark:bg-zinc-900 h-[800px]">
                <iframe 
                  src="/templates/e-commerce-dashboard" 
                  className="w-full h-full border-0"
                  title="E-Commerce Dashboard"
                />
              </div>
            </div>

            {/* Education Dashboard Template */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-violet-500/10 p-3 text-violet-500">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      School Admin
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Educational institution management
                    </p>
                  </div>
                </div>
                <Link
                  href="/templates/education-dashboard"
                  onClick={() => pushGtmEvent('vm_template_open', { template: 'education-dashboard', location: 'templates_index' })}
                  className="flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-500"
                >
                  Open Full View
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-zinc-100 dark:bg-zinc-900 h-[800px]">
                <iframe 
                  src="/templates/education-dashboard" 
                  className="w-full h-full border-0"
                  title="Education Dashboard"
                />
              </div>
            </div>

            {/* AI/ML Dashboard Template */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-rose-500/10 p-3 text-rose-500">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      AI Command Center
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      ML operations, model monitoring, and inference metrics
                    </p>
                  </div>
                </div>
                <Link
                  href="/templates/ai-ml-dashboard"
                  onClick={() => pushGtmEvent('vm_template_open', { template: 'ai-ml-dashboard', location: 'templates_index' })}
                  className="flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500"
                >
                  Open Full View
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-zinc-100 dark:bg-zinc-900 h-[900px]">
                <iframe 
                  src="/templates/ai-ml-dashboard" 
                  className="w-full h-full border-0"
                  title="AI/ML Dashboard"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
