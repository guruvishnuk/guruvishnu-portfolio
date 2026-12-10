import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { FreshBitesShowcase } from './FreshBitesShowcase';
import { VotingShowcase } from './VotingShowcase';
import { GithubProjectsExplorer } from './GithubProjectsExplorer';
import { projectsData } from '../../data/projects';
import { Sparkles, Github, Layers, ExternalLink } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

export const ProjectShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all-github' | 'case-studies'>('all-github');
  const additionalProjects = projectsData.filter(
    (p) => p.id !== 'fresh-bites' && p.id !== 'secure-voting'
  );

  return (
    <section id="projects" className="py-16 relative">
      {/* Section Sub-Navigation Tabs */}
      <div className="flex items-center justify-center mb-12 px-4">
        <div className="inline-flex items-center p-1.5 bg-[#0e0f14]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <button
            onClick={() => setActiveTab('all-github')}
            className={`relative px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'all-github' ? 'text-white' : 'text-[#8A8A8E] hover:text-white'
            }`}
          >
            {activeTab === 'all-github' && (
              <motion.div
                layoutId="projectMainTab"
                className="absolute inset-0 bg-[#4F8CFF] rounded-xl shadow-[0_4px_20px_rgba(79,140,255,0.4)]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Github className="w-4 h-4 relative z-10" />
            <span className="relative z-10">GitHub Projects & Live Demos</span>
          </button>

          <button
            onClick={() => setActiveTab('case-studies')}
            className={`relative px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'case-studies' ? 'text-white' : 'text-[#8A8A8E] hover:text-white'
            }`}
          >
            {activeTab === 'case-studies' && (
              <motion.div
                layoutId="projectMainTab"
                className="absolute inset-0 bg-[#4F8CFF] rounded-xl shadow-[0_4px_20px_rgba(79,140,255,0.4)]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Sparkles className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Featured Case Studies</span>
          </button>
        </div>
      </div>

      {/* Tab Content Views */}
      {activeTab === 'all-github' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <GithubProjectsExplorer />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center max-w-3xl mx-auto px-6 mb-16 space-y-4">
            <Badge variant="pulse">Full-Bleed Product Showcases</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F5F5F7]">
              Featured Production Ships
            </h2>
            <p className="text-[#8A8A8E] text-base md:text-lg">
              Detailed case studies focusing on challenge, technical approach, and measurable outcome.
            </p>
          </div>

          <FreshBitesShowcase />
          <VotingShowcase />

          {/* Additional Full-Stack Projects */}
          <div className="max-w-7xl mx-auto px-6 pt-20">
            <div className="mb-10 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#4F8CFF] font-semibold">
                <Layers className="w-3.5 h-3.5" />
                Full-Stack &amp; Web Applications
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
                More Real Projects From My Repositories
              </h3>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {additionalProjects.map((project) => (
                <motion.div key={project.id} variants={fadeInUp}>
                  <GlassCard
                    glow
                    className="h-full flex flex-col justify-between p-6 space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="glass">{project.period}</Badge>
                        <div className="flex flex-wrap gap-1 justify-end">
                          {project.metrics.slice(0, 2).map((m) => (
                            <span
                              key={m.label}
                              className="px-2 py-0.5 rounded-md bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 text-[10px] font-mono text-[#93C5FD]"
                            >
                              {m.value}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-[#F5F5F7]">
                          {project.title}
                        </h4>
                        <p className="text-xs font-mono text-[#4F8CFF] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-xs text-[#8A8A8E] leading-relaxed">
                        {project.approach}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#8A8A8E]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-colors"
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-[#F5F5F7] text-xs font-mono font-semibold transition-colors"
                          data-cursor="hover"
                        >
                          <Github className="w-3.5 h-3.5 text-[#4F8CFF]" />
                          <span>GitHub Code</span>
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </section>
  );
};
