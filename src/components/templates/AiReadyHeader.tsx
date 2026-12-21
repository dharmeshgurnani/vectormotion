"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pushGtmEvent } from "@/lib/analytics";

export type AiReadyHeaderProps = {
  template: string;
  category: string;
  headline: string;
  subheadline: string;
  bodyLine: string;
  aiPrompt: string;
};

export function AiReadyHeader(props: AiReadyHeaderProps) {
  const { template, category, headline, subheadline, bodyLine, aiPrompt } = props;

  function fireCta(cta: string, destination: string) {
    pushGtmEvent("vm_template_cta_click", {
      template,
      cta,
      location: "ai_ready_header",
      destination,
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/40 backdrop-blur p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          AI-ready {category} dashboard
        </p>
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {headline}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-300">
          {subheadline}
        </p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          {bodyLine}
        </p>

        <details className="mt-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/40 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Use this dashboard with your AI coding agent
          </summary>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-md bg-white dark:bg-zinc-900 p-3 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
{aiPrompt}
          </pre>
        </details>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/blocks"
            onClick={() => fireCta("browse_blocks", "/blocks")}
            className="inline-flex justify-center items-center gap-2 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-5 py-2.5 text-sm font-semibold hover:scale-[1.02] shadow"
          >
            Browse blocks <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
