'use client'
import React from 'react';
import { Home } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, YAxis, Cell } from 'recharts';

function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs));
}

interface OccupancyData {
   hall: string;
   occupancy: number;
   color: string;
   [key: string]: any;
}

interface DormOccupancyCardProps {
   className?: string;
   title?: string;
   subtitle?: string;
   data?: OccupancyData[];
}

const DEFAULT_DATA: OccupancyData[] = [
   { hall: 'North', occupancy: 100, color: '#f59e0b' },
   { hall: 'South', occupancy: 92, color: '#6366f1' },
   { hall: 'West', occupancy: 88, color: '#10b981' },
];

const DEFAULT_TITLE = "Housing";
const DEFAULT_SUBTITLE = "Dorm Occupancy";

export const DormOccupancyCard: React.FC<DormOccupancyCardProps> = ({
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
                  <Home className="h-5 w-5" />
               </div>
            </div>

            <div className="flex-1 w-full min-h-[120px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }} barSize={20}>
                     <XAxis type="number" hide domain={[0, 100]} />
                     <YAxis
                        type="category"
                        dataKey="hall"
                        tick={{ fontSize: 10, fill: '#71717a' }}
                        width={40}
                        axisLine={false}
                        tickLine={false}
                     />
                     <Tooltip cursor={false} content={() => null} />
                     <Bar dataKey="occupancy" radius={[0, 4, 4, 0]}>
                        {data.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
         <div className="absolute -bottom-4 -right-4 z-0 opacity-5 pointer-events-none">
            <Home className="w-32 h-32 text-indigo-500" />
         </div>
      </motion.div>
   );
};
