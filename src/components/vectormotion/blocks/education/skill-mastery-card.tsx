'use client'
import React from 'react';
import { Award } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, RadialBarChart, RadialBar, Tooltip, Legend } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SkillData {
  name: string;
  value: number;
  fill: string;
  [key: string]: any;
}

interface SkillMasteryCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  data?: SkillData[];
}

const DEFAULT_DATA: SkillData[] = [
  { name: 'Algebra', value: 90, fill: '#a855f7' },
  { name: 'Geometry', value: 70, fill: '#c084fc' },
];

const DEFAULT_TITLE = "Skills";
const DEFAULT_SUBTITLE = "Subject Mastery";

export const SkillMasteryCard: React.FC<SkillMasteryCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  data = DEFAULT_DATA,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-md flex flex-col h-full",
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
          <div className="rounded-xl bg-purple-50 dark:bg-purple-900/20 p-2.5 text-purple-500 dark:text-purple-400 flex items-center justify-center ring-1 ring-purple-100 dark:ring-purple-800">
            <Award className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[120px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="40%"
              outerRadius="100%"
              barSize={10}
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                background
                label={{ position: 'insideStart', fill: '#fff' }}
                dataKey="value"
                cornerRadius={10}
              />
              <Legend
                iconSize={8}
                layout="horizontal"
                verticalAlign="bottom"
                wrapperStyle={{ fontSize: '10px' }}
              />
              <Tooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2 shadow-sm text-xs">
                        <span className="font-bold">{payload[0]?.name ?? ''}:</span> {payload[0]?.value ?? 0}%
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <Award className="w-32 h-32 text-purple-500" />
      </div>
    </motion.div>
  );
};
