import React from "react";
import Link from "next/link";
import { ModelAccuracyCard } from "@/components/vectormotion/blocks/ai-ml/model-accuracy-card";
import { TrainingProgressCard } from "@/components/vectormotion/blocks/ai-ml/training-progress-card";
import { InferenceLatencyCard } from "@/components/vectormotion/blocks/ai-ml/inference-latency-card";
import { DataDriftCard } from "@/components/vectormotion/blocks/ai-ml/data-drift-card";
import { FeatureImportanceCard } from "@/components/vectormotion/blocks/ai-ml/feature-importance-card";
import { ViewAllCard } from "@/components/vectormotion/blocks/view-all-card";

export const AiMlBlockSection: React.FC = () => {
  return (
    <section className="w-full">
      <div className="flex gap-6 py-6 w-full border-b-2 justify-between">
        <h2 className="text-2xl">AI/ML</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        <Link href="/docs/ai-ml/model-accuracy-card">
          <ModelAccuracyCard className="w-full h-90" />
        </Link>
        <Link href="/docs/ai-ml/training-progress-card">
          <TrainingProgressCard className="w-full h-90" />
        </Link>
        <Link href="/docs/ai-ml/inference-latency-card">
          <InferenceLatencyCard className="w-full h-90" />
        </Link>
        <Link href="/docs/ai-ml/data-drift-card">
          <DataDriftCard className="w-full h-90" />
        </Link>
        <Link href="/docs/ai-ml/feature-importance-card">
          <FeatureImportanceCard className="w-full h-90" />
        </Link>
        <ViewAllCard
          className="w-full h-90"
          industry="AI/ML"
          docsLink="/blocks/ai-ml"
        />
      </div>
    </section>
  );
}
