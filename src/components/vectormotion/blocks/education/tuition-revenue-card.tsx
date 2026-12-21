'use client'
import React from 'react';
import { DollarSign } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface RevenueData {
  name: string;
  value: number;
  fill: string;
  [key: string]: any;
}

interface TuitionRevenueCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  revenueAmount?: string;
  revenueLabel?: string;
  pendingLabel?: string;
  data?: RevenueData[];
}

const DEFAULT_DATA: RevenueData[] = [
  { name: 'Collected', value: 85, fill: '#10b981' },
];

const DEFAULT_TITLE = "Revenue";
const DEFAULT_SUBTITLE = "Tuition Collection";
const DEFAULT_REVENUE_AMOUNT = "$4.2M";
const DEFAULT_REVENUE_LABEL = "Collected";
const DEFAULT_PENDING_LABEL = "15% Pending";

export const TuitionRevenueCard: React.FC<TuitionRevenueCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  revenueAmount = DEFAULT_REVENUE_AMOUNT,
  revenueLabel = DEFAULT_REVENUE_LABEL,
  pendingLabel = DEFAULT_PENDING_LABEL,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md flex flex-col h-full",
        className
      )}
    >
      <div className="p-5 flex flex-col h-full relative z-10">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="font-bold text-lg text-foreground">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground font-medium">
              {subtitle}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-500 dark:text-emerald-400 flex items-center justify-center ring-1 ring-emerald-100 dark:ring-emerald-800">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[120px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="100%"
              barSize={10}
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                background
                dataKey="value"
                cornerRadius={10}
              />
              <Tooltip cursor={false} content={() => null} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center z-10">
              <span className="text-2xl font-bold text-foreground">{revenueAmount}</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{revenueLabel}</p>
            </div>
          </div>
        </div>
        <div className="text-xs text-right text-muted-foreground relative z-10">{pendingLabel}</div>

        <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
          <DollarSign className="w-32 h-32 text-emerald-500" />
        </div>
      </div>
    </motion.div>
  );
};
