'use client'
import React from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, LineChart, Line, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StudyHoursData {
  day: string;
  hours: number;
  [key: string]: any;
}

interface StudyHoursCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  footerText?: string;
  data?: StudyHoursData[];
}

const DEFAULT_DATA: StudyHoursData[] = [
  { day: 'Mon', hours: 2 },
  { day: 'Tue', hours: 3 },
  { day: 'Wed', hours: 2.5 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 3.5 },
];

const DEFAULT_TITLE = "Study Time";
const DEFAULT_SUBTITLE = "Self-paced";
const DEFAULT_FOOTER_TEXT = "vs Last Week";

export const StudyHoursCard: React.FC<StudyHoursCardProps> = ({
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
      transition={{ duration: 0.5, delay: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-indigo-50 dark:bg-indigo-900/20 p-2.5 text-indigo-500 dark:text-indigo-400 flex items-center justify-center ring-1 ring-indigo-100 dark:ring-indigo-800">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[100px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Tooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 shadow-sm text-xs">
                        <span className="font-bold">{payload[0]?.payload?.day ?? ''}:</span> {payload[0]?.value ?? 0}h
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center mt-2">
          <div className="text-[10px] text-muted-foreground">{footerText}</div>
        </div>
      </div>
    </motion.div>
  );
};
