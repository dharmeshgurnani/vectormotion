'use client';
import React from "react";
import { ShoppingCart, TrendingDown, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CartAbandonmentCardProps {
  className?: string;
  title?: string;
  rate?: string;
  change?: number;
}

const DEFAULT_TITLE = "Cart Abandonment";
const DEFAULT_RATE = "68.7%";
const DEFAULT_CHANGE = -1.5;

export const CartAbandonmentCard: React.FC<CartAbandonmentCardProps> = ({
  className = "",
  title = DEFAULT_TITLE,
  rate = DEFAULT_RATE,
  change = DEFAULT_CHANGE,
}) => {
  const isInteractive = true;
  const index = 28;

  return (
    <motion.div
      layoutId={isInteractive ? `card-${index}-${title}` : undefined}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all flex flex-col group",
        isInteractive
          ? "cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700"
          : "",
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between relative z-10">
        <div>
          <h3 className="font-semibold text-lg tracking-tight text-foreground">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Last 24 hours</p>
        </div>
        <div className="rounded-full bg-zinc-100 dark:bg-zinc-800 p-2 text-foreground flex items-center justify-center">
          <ShoppingCart className="h-5 w-5 text-yellow-500" />
        </div>
      </div>
      <div className="relative z-10 flex-1 flex flex-col justify-end">
        <div className="text-3xl font-bold text-foreground mb-1">{rate}</div>
        <div className="flex items-center gap-2">
          <TrendingDown className="h-4 w-4 text-emerald-500" />
          <p className="text-sm text-muted-foreground">
            <span className="text-emerald-500">{change}%</span> from yesterday
          </p>
        </div>
      </div>
    </motion.div>
  );
};
