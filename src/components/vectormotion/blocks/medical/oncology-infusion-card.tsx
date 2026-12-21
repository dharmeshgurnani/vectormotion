'use client'
import React from 'react';
import { Armchair, Clock, Pill } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs));
}

interface InfusionChair {
   id: number;
   status: 'occupied' | 'available';
}

interface OncologyInfusionCardProps {
   className?: string;
   title?: string;
   subtitle?: string;
   occupancyRate?: string;
   pharmacyWaitTime?: string;
   mixingProgress?: number;
   chairs?: InfusionChair[];
}

// Simulated chair grid (4 rows of 5)
const DEFAULT_CHAIRS: InfusionChair[] = Array.from({ length: 20 }, (_, i) => ({
   id: i,
   status: i < 18 ? 'occupied' : 'available'
}));

const DEFAULT_TITLE = "Infusion Ctr";
const DEFAULT_SUBTITLE = "Chair Utilization";
const DEFAULT_OCCUPANCY_RATE = "90%";
const DEFAULT_PHARMACY_WAIT_TIME = "12m wait";
const DEFAULT_MIXING_PROGRESS = 45;

export const OncologyInfusionCard: React.FC<OncologyInfusionCardProps> = ({
   className = "",
   title = DEFAULT_TITLE,
   subtitle = DEFAULT_SUBTITLE,
   occupancyRate = DEFAULT_OCCUPANCY_RATE,
   pharmacyWaitTime = DEFAULT_PHARMACY_WAIT_TIME,
   mixingProgress = DEFAULT_MIXING_PROGRESS,
   chairs = DEFAULT_CHAIRS,
}) => {
   const isInteractive = true;
   const index = 47;

   return (
      <motion.div
         layoutId={isInteractive ? `card-${index}-${title}` : undefined}
         transition={{ duration: 0.4, ease: "easeOut" }}
         className={cn(
            "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all flex flex-col h-full",
            isInteractive ? "hover:border-pink-300 dark:hover:border-pink-700 hover:shadow-md" : "",
            className
         )}
      >
         <div className="p-5 flex flex-col h-full relative z-10">
            <div className="mb-4 flex items-start justify-between">
               <div>
                  <h3 className="font-bold text-lg text-foreground">
                     {title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                     <span className="relative flex h-2 w-2">
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                     </span>
                     <p className="text-sm text-muted-foreground font-medium">
                        {subtitle}
                     </p>
                  </div>
               </div>
               <div className="rounded-xl bg-pink-50 dark:bg-pink-900/20 p-2.5 text-pink-600 dark:text-pink-400 flex items-center justify-center ring-1 ring-pink-100 dark:ring-pink-800">
                  <Armchair className="h-5 w-5" />
               </div>
            </div>

            <div className="flex-1 space-y-4">
               <div className="flex items-center justify-between">
                  <div>
                     <span className="text-2xl font-bold text-foreground">{occupancyRate}</span>
                     <p className="text-xs text-muted-foreground">Occupancy</p>
                  </div>
                  <div className="flex gap-1">
                     {/* Mini grid visual */}
                     <div className="grid grid-cols-5 gap-1">
                        {chairs.map((chair) => (
                           <motion.div
                              key={chair.id}
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: chair.id * 0.02 }}
                              className={cn(
                                 "h-2 w-2 rounded-sm",
                                 chair.status === 'occupied' ? "bg-pink-500" : "bg-zinc-200 dark:bg-zinc-800"
                              )}
                           />
                        ))}
                     </div>
                  </div>
               </div>

               <div className="bg-muted p-3 rounded-xl border border-border">
                  <div className="flex items-start gap-3">
                     <div className="bg-card text-card-foreground p-1.5 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700">
                        <Pill className="h-4 w-4 text-pink-500" />
                     </div>
                     <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <span className="text-xs font-bold text-foreground">Pharmacy Mixing</span>
                           <span className="text-xs font-medium text-pink-600 dark:text-pink-400">{pharmacyWaitTime}</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                           <motion.div
                              initial={{ width: '0%' }}
                              animate={{ width: `${mixingProgress}%` }}
                              transition={{ duration: 1.5 }}
                              className="bg-pink-500 h-full rounded-full"
                           />
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </motion.div>
   );
};
