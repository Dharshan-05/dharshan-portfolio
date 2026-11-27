import React, { useState } from 'react';
import { SkillItem } from '@/config/portfolio';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { SkillDetailModal } from './SkillDetailModal';
import { playMetallicTick, initAudio } from '@/utils/audio';
import { Layers, Terminal, Sparkles, Database, Code2, Cpu } from 'lucide-react';

const CATEGORY_TABS = [
  { id: 'all', label: 'ALL DISCIPLINES', icon: Layers },
  { id: 'frontend', label: 'FRONTEND', icon: Code2 },
  { id: 'backend', label: 'BACKEND', icon: Terminal },
  { id: 'database', label: 'DATABASES', icon: Database },
  { id: 'ai_ml', label: 'AI & ML', icon: Cpu },
  { id: 'ecosystem', label: 'ECOSYSTEM', icon: Sparkles },
] as const;

export const CapabilitiesSection: React.FC = () => {
  const { capabilities } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeModalSkill, setActiveModalSkill] = useState<SkillItem | null>(null);

  const filteredSkills = capabilities.skills.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || skill.status === selectedStatus;
    return matchesCategory && matchesStatus;
  });

  const handleSkillClick = (skill: SkillItem) => {
    initAudio();
    playMetallicTick(1500, 0.04);
    setActiveModalSkill(skill);
  };

  const statusBadgeStyle = (status: SkillItem['status']) => {
    switch (status) {
      case 'WORKING WITH':
        return 'border-silver-bright/40 bg-black-surface text-silver-bright';
      case 'PROJECT EXPERIENCE':
        return 'border-crimson-vibrant/40 bg-crimson-dark/20 text-crimson-laser';
      case 'CURRENTLY EXPLORING':
        return 'border-silver-dim/20 bg-black-deep text-silver-subtle';
    }
  };

  return (
    <section
      id="capabilities"
      aria-label="Capabilities Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-crimson-dark/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="02"
        eyebrow="CAPABILITIES"
        title={capabilities.mainHeading}
        subtitle={capabilities.supportingText}
      />

      {/* Category Filter Navigation Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-silver-dim/15">
        {CATEGORY_TABS.map(({ id, label, icon: Icon }) => {
          const isActive = selectedCategory === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                initAudio();
                playMetallicTick(1100, 0.03);
                setSelectedCategory(id);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono tracking-wider transition-all select-none ${
                isActive
                  ? 'bg-silver-bright text-black-void font-bold shadow-[0_0_15px_rgba(240,240,240,0.25)]'
                  : 'bg-black-deep/80 text-silver-subtle border border-silver-dim/20 hover:text-silver-bright hover:border-silver-dim/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Status Filter Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-10 text-xs font-mono">
        <span className="text-silver-dim uppercase">FILTER BY STATUS:</span>
        {['all', 'WORKING WITH', 'PROJECT EXPERIENCE', 'CURRENTLY EXPLORING'].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => {
              initAudio();
              playMetallicTick(900, 0.02);
              setSelectedStatus(status);
            }}
            className={`px-2.5 py-1 rounded text-[11px] uppercase transition-colors ${
              selectedStatus === status
                ? 'bg-crimson-dark text-silver-specular border border-crimson-laser font-bold'
                : 'text-silver-muted border border-silver-dim/15 hover:text-silver-bright'
            }`}
          >
            {status === 'all' ? 'SHOW ALL' : status}
          </button>
        ))}
      </div>

      {/* Central Architecture Hub + Constellation Nodes Grid */}
      <div className="mb-6 p-4 rounded-xl border border-silver-dim/15 bg-black-deep/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-crimson-laser animate-pulse shadow-[0_0_10px_#ED244D]" />
          <span className="text-xs font-mono text-silver-bright font-semibold">
            DHARSHAN.SYS ARCHITECTURAL CONSTELLATION
          </span>
        </div>
        <span className="text-xs font-mono text-silver-dim">
          TAP ANY SKILL NODE FOR PROJECT CORRELATION & TECHNICAL SPECIFICATION
        </span>
      </div>

      {/* Skills Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => (
          <GlassPanel
            key={skill.id}
            variant="interactive"
            className="p-5 cursor-pointer group flex flex-col justify-between h-full border-silver-dim/20 hover:border-crimson-vibrant/40"
            onClick={() => handleSkillClick(skill)}
          >
            <div>
              {/* Category & Status Indicator */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono text-silver-dim uppercase tracking-wider">
                  {skill.category.replace('_', ' / ')}
                </span>
                <span
                  className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${statusBadgeStyle(
                    skill.status
                  )}`}
                >
                  {skill.status}
                </span>
              </div>

              {/* Skill Name */}
              <h3 className="text-lg font-display font-bold text-silver-bright group-hover:text-silver-specular transition-colors mb-2">
                {skill.name}
              </h3>

              {/* Short summary */}
              <p className="text-xs text-silver-subtle font-sans line-clamp-2 leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* Bottom Project tags or detail hint */}
            <div className="mt-4 pt-3 border-t border-silver-dim/10 flex items-center justify-between text-[11px] font-mono text-silver-dim">
              {skill.projects && skill.projects.length > 0 ? (
                <span className="text-silver-muted truncate max-w-[200px]">
                  Ref: {skill.projects[0]}
                </span>
              ) : (
                <span>Concept / Core Stack</span>
              )}
              <span className="group-hover:text-crimson-laser transition-colors font-bold">
                SPEC →
              </span>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Skill Detail Modal */}
      <SkillDetailModal
        skill={activeModalSkill}
        onClose={() => setActiveModalSkill(null)}
      />
    </section>
  );
};
