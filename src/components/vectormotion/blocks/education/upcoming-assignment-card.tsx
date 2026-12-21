'use client'
import React from 'react';
import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, Cell } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AssignmentStatus {
  status: string;
  count: number;
  color: string;
  [key: string]: any;
}

interface UpcomingAssignmentCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  data?: AssignmentStatus[];
  totalLabel?: string;
}

const DEFAULT_DATA: AssignmentStatus[] = [
  { status: 'Today', count: 1, color: '#ef4444' },
  { status: 'Tmrw', count: 3, color: '#f59e0b' },
  { status: 'Later', count: 4, color: '#6366f1' },
];

const DEFAULT_TITLE = "Assignments";
const DEFAULT_SUBTITLE = "Due Soon";
const DEFAULT_TOTAL_LABEL = "Total: 8 Pendings";

export const UpcomingAssignmentCard: React.FC<UpcomingAssignmentCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  data = DEFAULT_DATA,
  totalLabel = DEFAULT_TOTAL_LABEL,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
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
            <BookOpen className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[120px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <Tooltip cursor={false} content={() => null} />
              <XAxis
                dataKey="status"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#71717a' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center pt-1 text-xs text-muted-foreground">
          {totalLabel}
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <BookOpen className="w-32 h-32 text-indigo-500" />
      </div>
    </motion.div>
  );
};
