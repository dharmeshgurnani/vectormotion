'use client'
import React from 'react';
import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FundData {
  month: string;
  amount: number;
  [key: string]: any;
}

interface ScholarshipFundCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  data?: FundData[];
}

const DEFAULT_DATA: FundData[] = [
  { month: 'Jan', amount: 20000 },
  { month: 'Feb', amount: 25000 },
  { month: 'Mar', amount: 22000 },
  { month: 'Apr', amount: 30000 },
  { month: 'May', amount: 45000 },
];

const DEFAULT_TITLE = "Financial Aid";
const DEFAULT_SUBTITLE = "Scholarships";

export const ScholarshipFundCard: React.FC<ScholarshipFundCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-yellow-300 dark:hover:border-yellow-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-yellow-50 dark:bg-yellow-900/20 p-2.5 text-yellow-500 dark:text-yellow-400 flex items-center justify-center ring-1 ring-yellow-100 dark:ring-yellow-800">
            <GraduationCap className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[100px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="fundGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 shadow-sm text-xs">
                        <span className="font-bold">{payload[0]?.payload?.month ?? ''}:</span> ${payload[0]?.value?.toLocaleString() ?? 0}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#71717a' }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#eab308"
                fill="url(#fundGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <GraduationCap className="w-32 h-32 text-yellow-500" />
      </div>
    </motion.div>
  );
};
