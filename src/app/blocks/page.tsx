import React from "react";
import { FinanceBlockSection } from "./sections/finance-blocks-section";
import { AiMlBlockSection } from "./sections/ai-ml-blocks-section";
import { EducationBlockSection } from "./sections/education-blocks-section";
import { MedicalBlockSection } from "./sections/medical-blocks-section";
import { ECommerceBlocksSection } from "./sections/e-commerce-blocks-section";

export const metadata = {
  title: 'Blocks — Industry Dashboard Cards — Vector Motion',
  description:
    'Explore industry-specific dashboard cards for Finance, AI/ML, Education, Medical, and E-Commerce. Browse interactive, production-ready components for dashboards.',
};

export default function BlocksPage() {
  return (
    <div className="py-6">
      <h1 className="text-2xl font-semibold mb-4">
        Industry-Specific Dashboard Cards
      </h1>
      <p className="text-md text-zinc-400 max-w-5xl">
        Explore industry-specific dashboard cards for Finance, AI/ML, Education,
        Medical, and E-Commerce sectors. Each section highlights essential business
        metrics to provide a quick overview of operational insights and performance.
      </p>
      <div className="grid grid-cols-1 gap-6">
        <FinanceBlockSection />
        <AiMlBlockSection />
        <EducationBlockSection />
        <MedicalBlockSection />
        <ECommerceBlocksSection />
      </div>
    </div>
  );
}
