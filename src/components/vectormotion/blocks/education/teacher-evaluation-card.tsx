'use client'
import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, Cell } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface EvaluationData {
  rating: string;
  count: number;
  color: string;
  [key: string]: any;
}

interface TeacherEvaluationCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  data?: EvaluationData[];
}

const DEFAULT_DATA: EvaluationData[] = [
  { rating: '5', count: 8, color: '#f97316' },
  { rating: '4', count: 3, color: '#fdba74' },
  { rating: '3', count: 1, color: '#fed7aa' },
];

const DEFAULT_TITLE = "Evaluations";
const DEFAULT_SUBTITLE = "Teacher Feedback";

export const TeacherEvaluationCard: React.FC<TeacherEvaluationCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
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
            <p className="text-sm text-muted-foreground font-medium">
              {subtitle}
            </p>
          </div>
          <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500 dark:text-orange-400 flex items-center justify-center ring-1 ring-orange-100 dark:ring-orange-800">
            <Star className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="horizontal">
              <XAxis
                dataKey="rating"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#71717a' }}
              />
              <Tooltip cursor={false} content={() => null} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <Star className="w-32 h-32 text-orange-500" />
      </div>
    </motion.div>
  );
};
