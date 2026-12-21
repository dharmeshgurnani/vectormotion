"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Code2 } from "lucide-react";
import { pushGtmEvent } from "@/lib/analytics";

export const HomeSponsors: React.FC = () => {
  const demoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = demoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            pushGtmEvent("ai_workflow_demo_view", {
              location: "home_how_builders_use_section",
            });
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center mb-12">
          <div className="px-4 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-medium text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            How builders actually use VectorMotion
          </div>
        </div>

        <div
          ref={demoRef}
          className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 p-2.5">
              <Code2 className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Point your AI at VectorMotion, ship a dashboard in minutes
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Paste a single prompt into Cursor, Claude Code, or Codex. Your agent pulls the right block from
                the VectorMotion library and assembles a working dashboard instead of rebuilding KPI cards,
                tables, and charts from scratch.
              </p>

              <div className="mt-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-zinc-500 mb-2">
                  Example prompt your AI receives
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-md bg-zinc-50 dark:bg-zinc-900 p-3 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-mono leading-relaxed">
{`Build a SaaS admin dashboard using VectorMotion blocks
from /docs/ai-workflow. Need: KPI strip at top,
revenue line chart, MRR breakdown table, and a churn
cohort heatmap. Use the shadcn/ui theme.`}
                </pre>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/docs/ai-workflow"
                  className="inline-flex justify-center items-center gap-2 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-5 py-2.5 text-sm font-semibold hover:scale-[1.02] shadow"
                >
                  See the full prompt library <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex justify-center items-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  Browse the blocks — all free
                </Link>
              </div>

              <p className="mt-6 text-[11px] uppercase tracking-wider font-semibold text-zinc-500">
                Real builders, real receipts
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                We are early — no shipped case studies yet. If you build something with VectorMotion and want
                to share it here (name, screenshot, 2–3 sentence quote), we will feature it on this page and
                prioritise the blocks you need next.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100 underline underline-offset-4"
              >
                Send your build <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Honest builder count, only shown once we have one. Hidden until then. */}
        {false && (
          <p className="mt-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
            X builders are using VectorMotion to ship dashboards.
          </p>
        )}
      </div>
    </section>
  );
};
