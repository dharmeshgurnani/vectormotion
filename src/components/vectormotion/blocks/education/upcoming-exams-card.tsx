'use client'
import React from 'react';
import { CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ExamsData {
  name: string;
  value: number;
  fill: string;
  max: number;
  [key: string]: any;
}

interface UpcomingExamsCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  daysLeftValue?: string;
  daysLeftLabel?: string;
  examName?: string;
  data?: ExamsData[];
}

const DEFAULT_DATA: ExamsData[] = [
  { name: 'Days Left', value: 4, fill: '#ef4444', max: 14 },
];

const DEFAULT_TITLE = "Exams";
const DEFAULT_SUBTITLE = "Countdown";
const DEFAULT_DAYS_LEFT_VALUE = "4";
const DEFAULT_DAYS_LEFT_LABEL = "Days";
const DEFAULT_EXAM_NAME = "Calculus Midterm";

export const UpcomingExamsCard: React.FC<UpcomingExamsCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  daysLeftValue = DEFAULT_DAYS_LEFT_VALUE,
  daysLeftLabel = DEFAULT_DAYS_LEFT_LABEL,
  examName = DEFAULT_EXAM_NAME,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-red-300 dark:hover:border-red-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-red-50 dark:bg-red-900/20 p-2.5 text-red-500 dark:text-red-400 flex items-center justify-center ring-1 ring-red-100 dark:ring-red-800">
            <CalendarDays className="h-5 w-5" />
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
              <Tooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 shadow-sm text-xs">
                        <span className="font-bold">{payload[0]?.name ?? ''}:</span> {payload[0]?.value ?? 0} days
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <span className="text-2xl font-bold text-foreground">{daysLeftValue}</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{daysLeftLabel}</p>
            </div>
          </div>
        </div>
        <div className="text-center text-xs font-bold text-red-500">{examName}</div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <CalendarDays className="w-32 h-32 text-red-500" />
      </div>
    </motion.div>
  );
};
