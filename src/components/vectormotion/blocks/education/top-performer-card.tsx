'use client'
import React from 'react';
import { Medal } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PerformerData {
  name: string;
  value: number;
  fill: string;
  [key: string]: any;
}

interface TopPerformerCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  performerName?: string;
  scoreText?: string;
  rankText?: string;
  rankLabel?: string;
  data?: PerformerData[];
}

const DEFAULT_DATA: PerformerData[] = [
  { name: 'Score', value: 99.5, fill: '#eab308' },
];

const DEFAULT_TITLE = "Top Performer";
const DEFAULT_SUBTITLE = "Math Dept";
const DEFAULT_PERFORMER_NAME = "Alex Johnson";
const DEFAULT_SCORE_TEXT = "Score: 99.5%";
const DEFAULT_RANK_TEXT = "1st";
const DEFAULT_RANK_LABEL = "Rank";

export const TopPerformerCard: React.FC<TopPerformerCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  performerName = DEFAULT_PERFORMER_NAME,
  scoreText = DEFAULT_SCORE_TEXT,
  rankText = DEFAULT_RANK_TEXT,
  rankLabel = DEFAULT_RANK_LABEL,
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
            <Medal className="h-5 w-5" />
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
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <span className="text-2xl font-bold text-foreground">{rankText}</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{rankLabel}</p>
            </div>
          </div>
        </div>
        <div className="text-center">
          <div className="font-bold text-foreground">{performerName}</div>
          <div className="text-xs text-muted-foreground">{scoreText}</div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <Medal className="w-32 h-32 text-yellow-500" />
      </div>
    </motion.div>
  );
};
