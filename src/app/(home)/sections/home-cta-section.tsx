'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { trackCtaClick } from '@/lib/analytics';

export const CTASection: React.FC = () => {
   const [ctaIndex, setCtaIndex] = useState(0);
   const ctaWords = ['analytics', 'SaaS app', 'website`s', 'web apps'];

   useEffect(() => {
      const interval = setInterval(() => {
         setCtaIndex((prev) => (prev + 1) % ctaWords.length);
      }, 3000);
      return () => clearInterval(interval);
   }, [ctaWords.length]);

   return (
      <section className="relative py-40 overflow-hidden bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
         {/* Background Circles */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-120 h-120 rounded-full border border-zinc-200 dark:border-zinc-800 opacity-70" />
            <div className="absolute w-180 h-180 rounded-full border border-zinc-200 dark:border-zinc-800 opacity-50" />
            <div className="absolute w-240 h-240 rounded-full border border-zinc-200 dark:border-zinc-800 opacity-30" />
            <div className="absolute w-300 h-300 rounded-full border border-zinc-200 dark:border-zinc-800 opacity-20" />
         </div>

         {/* Bottom Gradient Fade */}
         <div className="absolute bottom-0 left-0 right-0 h-96 bg-linear-to-t from-sky-100 via-sky-50 to-transparent dark:from-sky-950/30 dark:via-sky-950/10 dark:to-transparent pointer-events-none" />

         {/* Floating Particles */}
         <div className="absolute inset-0 max-w-6xl mx-auto pointer-events-none">
            <motion.div
               animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-1/4 left-[15%] w-1.5 h-1.5 bg-blue-300 rounded-full blur-[1px]"
            />
            <motion.div
               animate={{ y: [0, 20, 0], opacity: [0.3, 0.8, 0.3] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-1/3 right-[20%] w-2 h-2 bg-blue-400 rounded-full blur-[1px]"
            />
            <motion.div
               animate={{ y: [0, -15, 0], opacity: [0.4, 0.9, 0.4] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
               className="absolute top-1/3 right-[25%] w-1 h-1 bg-blue-900 rounded-full"
            />
         </div>

         <div className="relative z-10 mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 leading-tight">
               Ready to modernize your&nbsp;
               <span className="relative inline-block min-w-fit md:min-w-fit text-left align-top h-[1.2em]">
                  <AnimatePresence mode="wait">
                     <motion.span
                        key={ctaWords[ctaIndex]}
                        initial={{ y: 40, opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -40, opacity: 0, filter: "blur(8px)" }}
                        transition={{ duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] }}
                        className="absolute left-0 right-0 text-left block text-transparent bg-clip-text bg-linear-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400"
                     >
                        {ctaWords[ctaIndex]}
                     </motion.span>
                  </AnimatePresence>
                  {/* Invisible Spacer */}
                  <span className="invisible" aria-hidden="true">{ctaWords[0]}?</span>
               </span>
               ?
            </h2>

            <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
               Free and open source. Build financial, medical, and AI dashboards with VectorMotion.
            </p>

            <Link
               href="/docs"
               onClick={() => trackCtaClick('browse_blocks', 'home_bottom_cta', '/docs')}
            >
               <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 cursor-pointer py-4 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-lg shadow-2xl shadow-zinc-200 dark:shadow-zinc-900/50 relative z-20"
               >
                  Browse Blocks
               </motion.button>
            </Link>
            <Link
               href="/articles"
               onClick={() => trackCtaClick('read_dashboard_guides', 'home_bottom_cta', '/articles')}
            >
               <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-bold text-base hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all shadow-lg cursor-pointer"
               >
                  Read Dashboard Guides
               </motion.button>
            </Link>
         </div>
      </section>
   );
};