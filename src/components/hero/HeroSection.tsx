import React from 'react';
import { motion } from 'motion/react';
import { Badge } from '../ui/Badge';
import { MagneticButton } from '../ui/MagneticButton';
import { RotatingRoleText } from './RotatingRoleText';
import { FlippableProfileCard } from '../profile/FlippableProfileCard';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { fadeInUp, staggerContainer, lineReveal } from '../../lib/motion-variants';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-20 pb-12 px-6 overflow-hidden select-none"
    >
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[#10F5A0]/10 rounded-full blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[480px] h-[480px] bg-[#E6C78B]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-[380px] h-[380px] bg-[#7C5CFF]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Editorial Luxury Ticker */}
      <div className="w-full max-w-7xl mx-auto mb-8 overflow-hidden border-y border-[#E6C78B]/15 py-2.5 bg-white/[0.015] backdrop-blur-md">
        <div className="animate-marquee flex items-center gap-10 text-[11px] font-mono uppercase tracking-[0.25em] text-[#E6C78B]/80">
          <span>CandorWorks · Alacrity Trade Platform</span>
          <span className="text-[#10F5A0]">✦</span>
          <span>Full Stack + AI Developer</span>
          <span className="text-[#7C5CFF]">✦</span>
          <span>React 19 · TypeScript · FastAPI · pgvector</span>
          <span className="text-[#10F5A0]">✦</span>
          <span>Naukri BrandQuezt #21 · Best Coder (JSpiders)</span>
          <span className="text-[#E6C78B]">✦</span>
          <span>CandorWorks · Alacrity Trade Platform</span>
          <span className="text-[#10F5A0]">✦</span>
          <span>Full Stack + AI Developer</span>
          <span className="text-[#7C5CFF]">✦</span>
          <span>React 19 · TypeScript · FastAPI · pgvector</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        {/* Left Column — Copy & Intro */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start gap-6 z-10"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeInUp}>
            <Badge variant="pulse" className="px-4 py-1.5 text-xs font-mono">
              Available for Hire · Pune, India
            </Badge>
          </motion.div>

          {/* H1 Heading */}
          <motion.div variants={lineReveal} className="overflow-hidden">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F6F7FA]">
              Hello, I'm{' '}
              <span className="font-[family-name:var(--font-editorial)] italic font-semibold bg-gradient-to-r from-[#F6F7FA] via-[#E6C78B] to-[#10F5A0] bg-clip-text text-transparent block sm:inline">
                Guruvishnu.
              </span>
            </h1>
          </motion.div>

          {/* Rotating Role Line */}
          <motion.div variants={fadeInUp} className="flex items-center gap-3">
            <span className="text-[#8A8A8E] text-lg sm:text-xl font-mono">I am a</span>
            <RotatingRoleText />
          </motion.div>

          {/* Positioning Statement */}
          <motion.p
            variants={fadeInUp}
            className="text-[#94A3B8] text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-sans"
          >
            Full Stack + AI Developer at{' '}
            <strong className="text-[#F4F7FB] font-semibold">CandorWorks</strong> with 1+ year of
            professional frontend experience. I build responsive{' '}
            <span className="text-[#10F5A0] font-medium">React & TypeScript</span> interfaces,{' '}
            <span className="text-[#7C5CFF] font-medium">Python/FastAPI</span> backends, and{' '}
            <span className="text-[#22D3EE] font-medium">RAG + pgvector</span> AI systems.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              variant="accent"
              onClick={() => {
                const element = document.getElementById('projects');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              variant="glass"
              asAnchor
              href="/Guruvishnu_Kajagar_Resume.pdf"
              target="_blank"
            >
              <Download className="w-4 h-4 text-[#10F5A0]" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Column — Luxury Bento Stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center gap-4"
        >
          <FlippableProfileCard />

          {/* Mini-Bento Highlights */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-[380px]">
            <div className="glass-card p-3.5 flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E6C78B]">
                Experience
              </span>
              <span className="text-lg font-bold text-[#F6F7FA]">1+ Year</span>
              <span className="text-xs text-[#94A3B8]">CandorWorks · React</span>
            </div>
            <div className="glass-card p-3.5 flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#10F5A0]">
                Recognition
              </span>
              <span className="text-lg font-bold text-[#F6F7FA]">Naukri #21</span>
              <span className="text-xs text-[#94A3B8]">Best Coder · JSpiders</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator down */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs font-mono text-[#8A8A8E]"
      >
        <span className="uppercase tracking-widest text-[10px]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#10F5A0]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
