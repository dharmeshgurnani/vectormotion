'use client'
import React from 'react';
import { Utensils, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs));
}

interface DietaryData {
   name: string;
   value: number;
   color: string;
   [key: string]: any;
}

interface DietaryOrdersCardProps {
   className?: string;
   title?: string;
   subtitle?: string;
   totalOrders?: number;
   pendingAllergens?: number;
   data?: DietaryData[];
}

const DEFAULT_DATA: DietaryData[] = [
   { name: 'Regular', value: 142, color: '#10b981' }, // emerald-500
   { name: 'Low Na+', value: 35, color: '#3b82f6' }, // blue-500
   { name: 'NPO', value: 12, color: '#ef4444' },     // red-500
   { name: 'Liquid', value: 8, color: '#f59e0b' },    // amber-500
];

const DEFAULT_TITLE = "Dietary";
const DEFAULT_SUBTITLE = "Meal Service";
const DEFAULT_TOTAL_ORDERS = 197;
const DEFAULT_PENDING_ALLERGENS = 3;

export const DietaryOrdersCard: React.FC<DietaryOrdersCardProps> = ({
   className = "",
   title = DEFAULT_TITLE,
   subtitle = DEFAULT_SUBTITLE,
   totalOrders = DEFAULT_TOTAL_ORDERS,
   pendingAllergens = DEFAULT_PENDING_ALLERGENS,
   data = DEFAULT_DATA,
}) => {
   const isInteractive = true;
   const index = 32;
   return (
      <motion.div
         layoutId={isInteractive ? `card-${index}-${title}` : undefined}
         transition={{ duration: 0.4, ease: "easeOut" }}
         className={cn(
            "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all flex flex-col h-full",
            isInteractive ? "hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-md" : "",
            className
         )}
      >
         <div className="p-5 flex flex-col h-full relative z-10">
            <div className="mb-2 flex items-start justify-between">
               <div>
                  <h3 className="font-bold text-lg text-foreground">
                     {title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                     <span className="relative flex h-2 w-2">
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
                     </span>
                     <p className="text-sm text-muted-foreground font-medium">
                        {subtitle}
                     </p>
                  </div>
               </div>
               <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500 dark:text-orange-400 flex items-center justify-center ring-1 ring-orange-100 dark:ring-orange-800">
                  <Utensils className="h-5 w-5" />
               </div>
            </div>

            <div className="flex-1 flex items-center gap-4">
               <div className="relative h-20 w-20 flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                           data={data}
                           innerRadius={25}
                           outerRadius={36}
                           paddingAngle={4}
                           dataKey="value"
                           stroke="none"
                        >
                           {data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                           ))}
                        </Pie>
                     </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                     <span className="text-xl font-bold text-foreground">{totalOrders}</span>
                  </div>
               </div>

               <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                     <div className="flex items-center gap-1.5">
                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: data[0]?.color }} />
                        <span className="text-muted-foreground">{data[0]?.name}</span>
                     </div>
                     <span className="font-bold text-foreground">{data[0]?.value}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                     <div className="flex items-center gap-1.5">
                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: data[2]?.color }} />
                        <span className="text-muted-foreground">{data[2]?.name}</span>
                     </div>
                     <span className="font-bold text-foreground">{data[2]?.value}</span>
                  </div>
               </div>
            </div>

            <div className="mt-3 flex items-start gap-2 p-2 rounded-lg bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30">
               <AlertCircle className="h-3.5 w-3.5 text-orange-500 mt-0.5" />
               <span className="text-xs font-medium text-orange-800 dark:text-orange-200">
                  <span className="font-bold">{pendingAllergens}</span> pending allergen checks
               </span>
            </div>
         </div>
      </motion.div>
   );
};
