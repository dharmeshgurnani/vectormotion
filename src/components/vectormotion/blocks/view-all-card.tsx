"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined)[]) {
    return twMerge(clsx(inputs));
}

interface ViewAllCardProps {
    className?: string;
    industry: string;
    docsLink: string;
}

export const ViewAllCard: React.FC<ViewAllCardProps> = ({
    className,
    industry,
    docsLink,
}) => {
    return (
        <Link href={docsLink}>
            <motion.div
                className={cn(
                    "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md flex flex-col h-full",
                    className
                )}
            >

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center gap-3 text-center h-full justify-center">
                    <motion.div
                        className="w-14 h-14 rounded-xl bg-gradient-to-br from-zinc-500/20 to-zinc-600/20 border border-white/10 flex items-center justify-center backdrop-blur-sm"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ArrowRight className="w-6 h-6 text-zinc-400 group-hover:text-zinc-300 transition-colors" />
                    </motion.div>

                    <div>
                        <h3 className="text-lg font-semibold text-forground">
                            View All
                        </h3>
                        <p className="text-sm text-forground opacity-60">
                            Explore {industry}
                        </p>
                    </div>
                </div>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
        </Link>
    );
};
