'use client'
import React from 'react';
import { Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface EventData {
  name: string;
  value: number;
  fill: string;
  max: number;
  [key: string]: any;
}

interface SchoolEventCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  daysValue?: string;
  daysLabel?: string;
  data?: EventData[];
}

const DEFAULT_DATA: EventData[] = [
  { name: 'Days Left', value: 3, fill: '#ec4899', max: 7 },
];

const DEFAULT_TITLE = "Events";
const DEFAULT_SUBTITLE = "Next Highlight";
const DEFAULT_DAYS_VALUE = "3";
const DEFAULT_DAYS_LABEL = "Days";

export const SchoolEventCard: React.FC<SchoolEventCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  daysValue = DEFAULT_DAYS_VALUE,
  daysLabel = DEFAULT_DAYS_LABEL,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-pink-300 dark:hover:border-pink-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-pink-50 dark:bg-pink-900/20 p-2.5 text-pink-500 dark:text-pink-400 flex items-center justify-center ring-1 ring-pink-100 dark:ring-pink-800">
            <Calendar className="h-5 w-5" />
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
              <span className="text-2xl font-bold text-foreground">{daysValue}</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{daysLabel}</p>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
          <Calendar className="w-32 h-32 text-pink-500" />
        </div>
      </div>
    </motion.div>
  );
};
