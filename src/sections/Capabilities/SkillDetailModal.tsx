import React, { useEffect } from 'react';
import { SkillItem } from '@/config/portfolio';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { X, Code, CheckCircle, ArrowRight } from 'lucide-react';
import { playMetallicTick } from '@/utils/audio';

interface SkillDetailModalProps {
  skill: SkillItem | null;
  onClose: () => void;
  onSelectProject?: (projectId: string) => void;
}

export const SkillDetailModal: React.FC<SkillDetailModalProps> = ({
  skill,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (skill) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [skill, onClose]);

  if (!skill) return null;

  const statusColorMap = {
    'WORKING WITH': 'border-silver-bright/50 bg-black-surface text-silver-specular',
    'PROJECT EXPERIENCE': 'border-crimson-vibrant/50 bg-crimson-dark/20 text-crimson-laser',
    'CURRENTLY EXPLORING': 'border-silver-dim/30 bg-black-deep text-silver-subtle',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Skill details for ${skill.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black-void/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassPanel variant="obsidian" className="border-silver-dim/30 p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-silver-dim/15 pb-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-silver-dim">
                CATEGORY: {skill.category.replace('_', ' / ')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-silver-specular text-metallic">
                {skill.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                playMetallicTick(800, 0.03);
                onClose();
              }}
              className="p-2 rounded-lg border border-silver-dim/20 text-silver-dim hover:text-crimson-laser hover:border-crimson-vibrant/40 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-silver-dim uppercase">VERIFIED STATUS:</span>
            <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold uppercase border ${statusColorMap[skill.status]}`}>
              {skill.status}
            </span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-silver-muted uppercase tracking-wider">OVERVIEW</span>
            <p className="text-silver-bright text-sm sm:text-base font-sans leading-relaxed">
              {skill.description}
            </p>
          </div>

          {/* Associated Verified Projects */}
          {skill.projects && skill.projects.length > 0 && (
            <div className="pt-4 border-t border-silver-dim/15 space-y-2">
              <span className="text-xs font-mono text-crimson-laser uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                VERIFIED PROJECT IMPLEMENTATIONS
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {skill.projects.map((proj) => (
                  <button
                    key={proj}
                    type="button"
                    onClick={() => {
                      if (onSelectProject) {
                        onClose();
                        onSelectProject(proj);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/30 bg-black-surface text-xs font-mono text-silver-bright hover:border-crimson-vibrant/50 hover:text-crimson-laser transition-all"
                  >
                    <span>{proj}</span>
                    <ArrowRight className="w-3 h-3 text-silver-dim" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="pt-4 border-t border-silver-dim/10 text-[11px] font-mono text-silver-dim flex items-center gap-2">
            <CheckCircle className="w-3.5 h-3.5 text-crimson-laser shrink-0" />
            <span>Honest student assessment: no arbitrary numerical proficiency scores.</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
