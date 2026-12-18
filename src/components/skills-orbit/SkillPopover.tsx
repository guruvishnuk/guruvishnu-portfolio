import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillCategory } from '../../types/portfolio';
import { X, Award } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';

interface SkillPopoverProps {
  skill: SkillCategory | null;
  onClose: () => void;
}

export const SkillPopover: React.FC<SkillPopoverProps> = ({ skill, onClose }) => {
  useEffect(() => {
    if (!skill) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [skill, onClose]);

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          key="skill-popover-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
        >
          <GlassCard className="relative p-6 border-[#10F5A0]/40 bg-[#0a0a0c]/95 shadow-[0_0_50px_rgba(79,140,255,0.2)]">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-[#8A8A8E] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <Badge variant="accent">{skill.ring} Ring</Badge>
              <span className="text-xs font-mono text-[#8A8A8E]">{skill.level}</span>
            </div>

            <h3 className="text-2xl font-bold text-[#F5F5F7] mb-2">{skill.name}</h3>
            <p className="text-sm text-[#8A8A8E] leading-relaxed mb-6 font-sans">
              {skill.description}
            </p>

            <div className="p-4 rounded-xl bg-[#10F5A0]/10 border border-[#10F5A0]/30 space-y-2">
              <div className="flex items-center gap-2 text-[#10F5A0] font-semibold text-xs uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Production Context</span>
              </div>

              <h3 id="skill-popover-title" className="text-2xl font-bold text-[#F5F5F7] mb-2">
                {skill.name}
              </h3>
              <p className="text-sm text-[#8A8A8E] leading-relaxed mb-6 font-sans">
                {skill.description}
              </p>

              <div className="p-4 rounded-xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 space-y-2">
                <div className="flex items-center gap-2 text-[#4F8CFF] font-semibold text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Production Context</span>
                </div>
                <p className="text-xs sm:text-sm text-[#F5F5F7] font-medium leading-normal">
                  "{skill.context}"
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
