
'use client'
import React from 'react';
import { Coffee } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, Cell } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CafeteriaData {
  day: string;
  meals: number;
  [key: string]: any;
}

interface CafeteriaStatsCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  totalServed?: string;
  status?: string;
  data?: CafeteriaData[];
}

const DEFAULT_DATA: CafeteriaData[] = [
  { day: 'M', meals: 820 },
  { day: 'T', meals: 850 },
  { day: 'W', meals: 880 },
  { day: 'T', meals: 840 },
  { day: 'F', meals: 750 },
];

const DEFAULT_TITLE = "Cafeteria";
const DEFAULT_SUBTITLE = "Meals Served";
const DEFAULT_TOTAL_SERVED = "850";
const DEFAULT_STATUS = "Today";

export const CafeteriaStatsCard: React.FC<CafeteriaStatsCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  totalServed = DEFAULT_TOTAL_SERVED,
  status = DEFAULT_STATUS,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-md flex flex-col h-full",
        className
      )}
    >
      <div className="p-5 flex flex-col h-full relative z-10">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="font-bold text-lg text-foreground">
              {title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-foreground">{totalServed}</span>
              <span className="text-xs font-medium text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded-full">
                {status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {subtitle}
            </p>
          </div>
          <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500 dark:text-orange-400 flex items-center justify-center ring-1 ring-orange-100 dark:ring-orange-800">
            <Coffee className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#71717a' }}
              />
              <Tooltip
                cursor={{ fill: 'transparent' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 shadow-sm">
                        <span className="text-sm font-medium text-foreground">
                          {payload[0]?.payload?.day ?? ''}: {payload[0]?.value ?? 0}
                        </span>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="meals" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 2 ? '#f97316' : '#fdba74'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
          <Coffee className="w-32 h-32 text-orange-500" />
        </div>
      </div>
    </motion.div>
  );
};
