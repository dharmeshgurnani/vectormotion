'use client'
import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SubmissionData {
  name: string;
  value: number;
  color: string;
  [key: string]: any;
}

interface ProjectSubmissionCardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  totalProjects?: number;
  nextDeadlineLabel?: string;
  nextDeadlineTitle?: string;
  nextDeadlineTime?: string;
  teamLabel?: string;
  teamValue?: string;
  data?: SubmissionData[];
}

const DEFAULT_DATA: SubmissionData[] = [
  { name: 'Submitted', value: 3, color: '#10b981' },
  { name: 'Draft', value: 1, color: '#f59e0b' },
  { name: 'Pending', value: 1, color: '#e4e4e7' },
];

const DEFAULT_TITLE = "Projects";
const DEFAULT_SUBTITLE = "Submission Status";
const DEFAULT_TOTAL_PROJECTS = 5;
const DEFAULT_NEXT_DEADLINE_LABEL = "Next Deadline";
const DEFAULT_NEXT_DEADLINE_TITLE = "Science Fair";
const DEFAULT_NEXT_DEADLINE_TIME = "In 3 Days";
const DEFAULT_TEAM_LABEL = "Team";
const DEFAULT_TEAM_VALUE = "3 Members";

export const ProjectSubmissionCard: React.FC<ProjectSubmissionCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  totalProjects = DEFAULT_TOTAL_PROJECTS,
  nextDeadlineLabel = DEFAULT_NEXT_DEADLINE_LABEL,
  nextDeadlineTitle = DEFAULT_NEXT_DEADLINE_TITLE,
  nextDeadlineTime = DEFAULT_NEXT_DEADLINE_TIME,
  teamLabel = DEFAULT_TEAM_LABEL,
  teamValue = DEFAULT_TEAM_VALUE,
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
            <FolderGit2 className="h-5 w-5" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[120px] relative flex items-center gap-2">
          <div className="h-[100px] w-[100px] relative shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={25}
                  outerRadius={45}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip cursor={false} content={() => null} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-foreground">{totalProjects}</span>
            </div>
          </div>

          <div className="flex-1 space-y-2">
            <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded p-2">
              <p className="text-[10px] text-muted-foreground font-medium">{nextDeadlineLabel}</p>
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{nextDeadlineTitle}</p>
              <p className="text-[10px] text-indigo-500">{nextDeadlineTime}</p>
            </div>
            <div className="flex justify-between text-xs px-1">
              <span className="text-muted-foreground">{teamLabel}</span>
              <span className="font-bold text-foreground">{teamValue}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
        <FolderGit2 className="w-24 h-24 text-indigo-500" />
      </div>
    </motion.div >
  );
};
