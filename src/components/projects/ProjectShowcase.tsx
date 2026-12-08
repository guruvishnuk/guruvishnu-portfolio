import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { FreshBitesShowcase } from './FreshBitesShowcase';
import { VotingShowcase } from './VotingShowcase';
import { projectsData } from '../../data/projects';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

type ProjectFilter = 'all' | 'fullstack' | 'frontend';

const FULLSTACK_IDS = new Set(['codelab', 'shreeva-fashions', 'ems-fullstack']);

export const ProjectShowcase: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const additionalProjects = projectsData
    .filter((p) => p.id !== 'fresh-bites' && p.id !== 'secure-voting')
    .filter((p) => {
      if (filter === 'fullstack') return FULLSTACK_IDS.has(p.id);
      if (filter === 'frontend') return !FULLSTACK_IDS.has(p.id);
      return true;
    });

  return (
    <section id="projects" className="py-16 relative">
      <div className="text-center max-w-3xl mx-auto px-6 mb-16 space-y-4">
        <Badge variant="pulse">Featured &amp; Full-Stack Work</Badge>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-[#F5F5F7]">
          Projects I've Built
        </h2>
        <p className="text-slate-600 dark:text-[#8A8A8E] text-base md:text-lg">
          Real applications across React, Next.js, TypeScript, FastAPI, Django, and Java Spring Boot.
        </p>
      </div>

      <FreshBitesShowcase />
      <VotingShowcase />

      {/* Full-Stack & Additional Projects Grid */}
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-[#4F8CFF] font-semibold">
              <Layers className="w-3.5 h-3.5" />
              Full-Stack &amp; Web Applications
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F5F5F7]">
              More Real Projects From My Repositories
            </h3>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {([
              { id: 'all', label: 'All' },
              { id: 'fullstack', label: 'Full-Stack' },
              { id: 'frontend', label: 'Frontend & Interactive' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                data-cursor="hover"
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-blue-600 dark:bg-[#4F8CFF] text-white font-semibold shadow-sm'
                    : 'bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-[#8A8A8E] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {additionalProjects.map((project) => (
            <motion.div key={project.id} variants={fadeInUp}>
              <GlassCard
                glow
                className="h-full flex flex-col justify-between p-6 md:p-7 space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="glass">{project.period}</Badge>
                    <div className="flex flex-wrap gap-1.5 justify-end">
                      {project.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="px-2 py-0.5 rounded-md bg-blue-500/10 dark:bg-[#4F8CFF]/15 border border-blue-500/20 dark:border-[#4F8CFF]/30 text-[10px] font-mono text-blue-700 dark:text-[#93C5FD]"
                        >
                          {m.value}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                      {project.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-mono text-blue-600 dark:text-[#4F8CFF] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8A8A8E] leading-relaxed">
                    {project.approach}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-[#8A8A8E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-colors"
                      data-cursor="hover"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-[#F5F5F7] text-xs font-mono font-semibold transition-colors"
                      data-cursor="hover"
                    >
                      <Github className="w-3.5 h-3.5 text-blue-600 dark:text-[#4F8CFF]" />
                      <span>GitHub Code</span>
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
