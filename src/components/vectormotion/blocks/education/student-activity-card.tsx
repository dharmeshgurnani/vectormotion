'use client'
import React from 'react';
import { Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, BarChart, Bar, Tooltip, Cell, XAxis } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ActivityData {
  day: string;
  score: number;
  [key: string]: any;
}

interface StudentActivityCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  footerText?: string;
  data?: ActivityData[];
}

const DEFAULT_DATA: ActivityData[] = [
  { day: 'M', score: 20 },
  { day: 'T', score: 40 },
  { day: 'W', score: 35 },
  { day: 'T', score: 60 },
  { day: 'F', score: 50 },
  { day: 'S', score: 80 },
  { day: 'S', score: 65 },
];

const DEFAULT_TITLE = "Activity";
const DEFAULT_SUBTITLE = "Platform Usage";
const DEFAULT_FOOTER_TEXT = "Weekly Engagement";

export const StudentActivityCard: React.FC<StudentActivityCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  footerText = DEFAULT_FOOTER_TEXT,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-cyan-300 dark:hover:border-cyan-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-cyan-50 dark:bg-cyan-900/20 p-2.5 text-cyan-500 dark:text-cyan-400 flex items-center justify-center ring-1 ring-cyan-100 dark:ring-cyan-800">
            <Activity className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[120px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <Tooltip cursor={false} content={() => null} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#71717a' }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 5 ? '#06b6d4' : '#e4e4e7'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="text-xs text-center text-muted-foreground mt-2">{footerText}</div>

        <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
          <Activity className="w-32 h-32 text-cyan-500" />
        </div>
      </div>
    </motion.div>
  );
};
