'use client'
import React from 'react';
import { motion } from 'motion/react';
import { Layers, Zap, Palette, Code2, Layout, BarChart3 } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    { icon: Layers, title: "100+ Components", desc: "Comprehensive library for Finance, Medical, Education, and AI dashboards." },
    { icon: Zap, title: "Lightning Fast", desc: "Built on React 19 and Tailwind CSS v4 for zero-runtime overhead." },
    { icon: Palette, title: "Themable", desc: "Native dark mode support and easy customization via CSS variables." },
    { icon: Code2, title: "Type Safe", desc: "Written in TypeScript with complete type definitions included." },
    { icon: Layout, title: "Responsive", desc: "Mobile-first layouts that adapt seamlessly to any screen size." },
    { icon: BarChart3, title: "Data Rich", desc: "Integrated with Recharts for beautiful, animated data visualization." },
  ];

  return (
    <section className="py-24 bg-white dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Everything you need to ship</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Stop reinventing the wheel. Our components are crafted with attention to detail, performance, and developer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-white dark:hover:bg-zinc-800 transition-colors hover:shadow-lg hover:shadow-zinc-200/50 dark:hover:shadow-zinc-900/50 group"
            >
              <div className="h-12 w-12 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};