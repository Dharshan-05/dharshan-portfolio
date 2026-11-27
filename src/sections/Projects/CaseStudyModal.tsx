import React, { useEffect, useState } from 'react';
import { FeaturedProjectItem } from '@/config/portfolio';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { X, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/icons/SocialIcons';
import { playMetallicTick } from '@/utils/audio';

interface CaseStudyModalProps {
  project: FeaturedProjectItem | null;
  onClose: () => void;
}

const CASE_STUDY_SECTIONS = [
  { id: 'idea', number: '01', title: 'THE IDEA' },
  { id: 'experience', number: '02', title: 'THE EXPERIENCE' },
  { id: 'architecture', number: '03', title: 'THE ARCHITECTURE' },
  { id: 'engineering', number: '04', title: 'THE ENGINEERING' },
  { id: 'qualityAndSecurity', number: '05', title: 'QUALITY & SECURITY' },
  { id: 'status', number: '06', title: 'VERIFIED STATUS' },
] as const;

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<keyof FeaturedProjectItem['caseStudy']>('idea');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Case study for ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black-void/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassPanel variant="obsidian" className="border-silver-dim/30 p-6 sm:p-10 space-y-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-silver-dim/15 pb-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded border border-crimson-vibrant/40 bg-crimson-dark/20 text-crimson-laser text-[10px] font-mono font-bold uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-silver-dim">
                  SPECIFICATION ARCHIVE
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-silver-specular text-metallic">
                {project.title}
              </h3>
              <p className="text-sm font-mono text-silver-subtle">
                {project.headline}
              </p>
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
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Metrics Row */}
          {project.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="p-3.5 rounded-lg border border-silver-dim/15 bg-black-surface/60">
                  <div className="text-[10px] font-mono text-silver-dim uppercase">{m.label}</div>
                  <div className="text-base sm:text-lg font-mono font-bold text-silver-specular mt-0.5">{m.value}</div>
                  {m.note && <div className="text-[10px] font-sans text-silver-muted mt-0.5">{m.note}</div>}
                </div>
              ))}
            </div>
          )}

          {/* Section Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-silver-dim/15 pb-3">
            {CASE_STUDY_SECTIONS.map((sec) => {
              const isActive = activeTab === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    playMetallicTick(1100, 0.02);
                    setActiveTab(sec.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all ${
                    isActive
                      ? 'border border-crimson-vibrant bg-crimson-dark text-silver-specular font-bold shadow-[0_0_12px_rgba(220,20,60,0.3)]'
                      : 'border border-silver-dim/15 bg-black-deep text-silver-subtle hover:text-silver-bright hover:border-silver-dim/40'
                  }`}
                >
                  <span className={isActive ? 'text-crimson-laser' : 'text-silver-dim'}>{sec.number}</span>
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Content Panel */}
          <div className="p-6 rounded-xl border border-silver-dim/20 bg-black-surface/50 min-h-[160px] space-y-3">
            <div className="text-xs font-mono text-crimson-laser font-semibold uppercase tracking-wider">
              {CASE_STUDY_SECTIONS.find((s) => s.id === activeTab)?.title}
            </div>
            <p className="text-silver-bright text-sm sm:text-base font-sans leading-relaxed">
              {project.caseStudy[activeTab]}
            </p>
          </div>

          {/* Verified Details List */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-mono text-silver-dim uppercase tracking-wider">
              TECHNICAL AUDIT INVARIANTS:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-silver-subtle">
              {project.verifiedDetails.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded border border-silver-dim/10 bg-black-deep">
                  <ShieldCheck className="w-3.5 h-3.5 text-crimson-laser shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-silver-dim/15">
            <div className="text-xs font-mono text-silver-dim">
              STATUS: <span className="text-silver-bright font-bold">{project.status}</span>
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-silver-dim/30 bg-black-surface text-xs font-mono text-silver-bright hover:border-silver-specular hover:text-silver-specular transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>VIEW SOURCE CODE</span>
                  <ArrowUpRight className="w-3 h-3 text-silver-dim" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-crimson-vibrant/40 bg-crimson-dark/20 text-xs font-mono text-silver-specular hover:bg-crimson-vibrant hover:text-white transition-all"
              >
                CLOSE DOSSIER
              </button>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
