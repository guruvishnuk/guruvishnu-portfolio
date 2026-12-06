import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { metricsData } from '../../data/metrics';
import {
  Zap,
  ChevronDown,
  AlertCircle,
  Wrench,
  CheckCircle2,
  FolderGit2,
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

export const PerformanceDashboard: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="dashboard" className="py-24 px-6 max-w-7xl mx-auto relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#4F8CFF]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-4 max-w-2xl">
          <Badge variant="pulse">Real Engineering Work</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-[#F5F5F7]">
            What I've Built &amp; Optimized
          </h2>
          <p className="text-slate-600 dark:text-[#8A8A8E] text-base md:text-lg">
            Real problems I worked on at CandorWorks and in my personal projects. Click{' '}
            <span className="text-slate-900 dark:text-[#F5F5F7] font-medium">
              "See how I implemented this"
            </span>{' '}
            on any card to see the exact steps and tools used.
          </p>
        </div>

        <div className="glass-pill px-4 py-2 flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-[#8A8A8E] self-start md:self-auto border border-slate-200 dark:border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          <span>CandorWorks &amp; Personal Projects</span>
        </div>
      </div>

      {/* Engineering Impact Card Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
      >
        {metricsData.map((metric) => {
          const isExpanded = expandedId === metric.id;

          return (
            <motion.div key={metric.id} variants={fadeInUp}>
              <GlassCard
                glow
                className={`relative flex flex-col justify-between p-6 group transition-colors ${
                  isExpanded
                    ? 'border-blue-500/50 dark:border-[#4F8CFF]/50'
                    : ''
                }`}
              >
                <div>
                  {/* Project & Icon row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-blue-600 dark:text-[#4F8CFF] font-medium">
                      <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
                      {metric.project}
                    </span>
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-blue-600 dark:text-[#4F8CFF] group-hover:bg-[#4F8CFF] group-hover:text-white transition-colors shrink-0">
                      <Zap className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Category label */}
                  <span className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#8A8A8E] mb-2">
                    {metric.label}
                  </span>

                  {/* Main technique/work headline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7] mb-3 gradient-accent-text leading-tight">
                    {metric.headline}
                  </h3>

                  {/* Concise summary */}
                  <p className="text-xs md:text-sm text-slate-600 dark:text-[#8A8A8E] leading-relaxed font-sans border-t border-slate-200 dark:border-white/5 pt-3 mb-4">
                    {metric.detail}
                  </p>
                </div>

                {/* Expandable Implementation Walkthrough */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mb-4 p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 space-y-3 text-xs">
                        {/* Problem */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 font-mono font-semibold text-amber-600 dark:text-amber-400 uppercase text-[11px]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>The Problem</span>
                          </div>
                          <p className="text-slate-600 dark:text-[#8A8A8E] leading-relaxed">
                            {metric.implementation.problem}
                          </p>
                        </div>

                        {/* How I implemented it */}
                        <div className="space-y-1.5 pt-1 border-t border-slate-200 dark:border-white/10">
                          <div className="flex items-center gap-1.5 font-mono font-semibold text-blue-600 dark:text-[#4F8CFF] uppercase text-[11px]">
                            <Wrench className="w-3.5 h-3.5 shrink-0" />
                            <span>How I Implemented It</span>
                          </div>
                          <ul className="space-y-1.5 text-slate-700 dark:text-[#D1D5DB] leading-relaxed">
                            {metric.implementation.steps.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2">
                                <span className="text-blue-600 dark:text-[#4F8CFF] font-mono font-bold mt-0.5">
                                  {sIdx + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Outcome */}
                        <div className="space-y-1 pt-1 border-t border-slate-200 dark:border-white/10">
                          <div className="flex items-center gap-1.5 font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>Result</span>
                          </div>
                          <p className="text-slate-600 dark:text-[#8A8A8E] leading-relaxed">
                            {metric.implementation.outcome}
                          </p>
                        </div>

                        {/* Tech used */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {metric.implementation.techUsed.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-blue-500/10 dark:bg-[#4F8CFF]/15 border border-blue-500/20 dark:border-[#4F8CFF]/30 text-[10px] font-mono text-blue-700 dark:text-[#93C5FD]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleExpand(metric.id)}
                  aria-expanded={isExpanded}
                  data-cursor="hover"
                  className={`relative z-10 w-full py-2.5 px-3.5 rounded-xl border text-xs font-mono font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    isExpanded
                      ? 'bg-blue-600/10 dark:bg-[#4F8CFF]/15 border-blue-500/40 dark:border-[#4F8CFF]/50 text-blue-700 dark:text-white'
                      : 'bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#F5F5F7] hover:border-blue-500/40 dark:hover:border-[#4F8CFF]/50 hover:text-blue-600 dark:hover:text-[#4F8CFF]'
                  }`}
                >
                  <span>
                    {isExpanded ? 'Hide implementation' : 'See how I implemented this'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
