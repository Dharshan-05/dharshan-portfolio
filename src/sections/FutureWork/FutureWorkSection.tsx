import React, { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { AlertTriangle, Network, UserCheck } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

export const FutureWorkSection: React.FC = () => {
  const { futureWork } = usePortfolio();
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(0);

  const handleSelectLayer = (idx: number) => {
    initAudio();
    playMetallicTick(1100 + idx * 70, 0.03);
    setSelectedLayerIndex(idx);
  };

  return (
    <section
      id="future-work"
      aria-label="Future Work Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[450px] h-[450px] bg-crimson-dark/15 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="05"
        eyebrow="FUTURE DIRECTIONS"
        title="AI COMPANY OS"
        subtitle={futureWork.headline}
      />

      {/* Prominent Future Work Notice Banner */}
      <div className="mb-8 p-4 rounded-xl border border-crimson-vibrant/50 bg-crimson-dark/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_0_30px_rgba(220,20,60,0.2)]">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-crimson-laser shrink-0 animate-pulse" />
          <div>
            <div className="text-xs font-mono font-bold text-silver-specular tracking-wider">
              {futureWork.isFutureWorkNotice}
            </div>
            <div className="text-[11px] font-sans text-silver-subtle">
              Long-term architectural research & development vision. Not claimed as an operational product.
            </div>
          </div>
        </div>
        <span className="px-3 py-1 rounded bg-black-surface border border-silver-dim/20 text-[10px] font-mono text-silver-bright font-bold shrink-0">
          STATUS: {futureWork.status}
        </span>
      </div>

      {/* Main Feature Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Conceptual Overview & Foundation (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <GlassPanel variant="obsidian" className="p-8 sm:p-10 border-silver-dim/20 space-y-6">
            <div className="flex items-center justify-between border-b border-silver-dim/15 pb-4">
              <span className="text-xs font-mono text-silver-dim uppercase tracking-wider">
                ARCHITECTURAL INTENT
              </span>
              <span className="text-xs font-mono text-crimson-laser font-bold">
                SUPERVISED AGENT MATRIX
              </span>
            </div>

            <p className="text-silver-bright text-base font-sans leading-relaxed whitespace-pre-line">
              {futureWork.description}
            </p>

            <div className="pt-6 border-t border-silver-dim/15 space-y-3">
              <span className="text-xs font-mono text-silver-dim uppercase tracking-wider block">
                RESEARCH FOUNDATIONS & PROTOCOLS
              </span>
              <div className="space-y-2">
                {futureWork.technicalFoundation.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs font-mono text-silver-subtle">
                    <span className="text-crimson-laser font-bold">▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Interactive Multi-Tier Corporate Layer Architecture (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <GlassPanel variant="interactive" className="p-8 border-silver-dim/25 space-y-6">
            <div className="flex items-center justify-between border-b border-silver-dim/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Network className="w-4 h-4 text-crimson-laser" />
                <span className="text-xs font-mono text-silver-bright font-semibold uppercase tracking-wider">
                  LAYERED GOVERNANCE DAG
                </span>
              </div>
              <span className="text-[11px] font-mono text-silver-dim">
                CLICK TO INSPECT RESPONSIBILITY
              </span>
            </div>

            {/* Interactive Architecture Hierarchy Layers */}
            <div className="space-y-2.5">
              {futureWork.potentialArchitecture.map((arch, idx) => {
                const isSelected = selectedLayerIndex === idx;
                return (
                  <div
                    key={arch.layer}
                    onClick={() => handleSelectLayer(idx)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-crimson-vibrant bg-crimson-dark/25 shadow-[0_0_20px_rgba(220,20,60,0.25)]'
                        : 'border-silver-dim/15 bg-black-surface/50 hover:border-silver-dim/35 hover:bg-black-surface'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono font-bold ${isSelected ? 'text-crimson-laser' : 'text-silver-dim'}`}>
                        {arch.layer}
                      </span>
                      <div>
                        <div className="text-xs sm:text-sm font-display font-bold text-silver-bright">
                          {arch.title}
                        </div>
                        <div className="text-[11px] font-sans text-silver-subtle line-clamp-1">
                          {arch.role}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-crimson-laser shadow-[0_0_8px_#ED244D]" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected Layer Detail */}
            <div className="p-4 rounded-xl border border-silver-dim/20 bg-black-deep/80 text-xs font-mono space-y-1">
              <div className="text-crimson-laser font-bold flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5" />
                <span>INSPECTING: {futureWork.potentialArchitecture[selectedLayerIndex].title}</span>
              </div>
              <div className="text-silver-bright font-sans text-xs">
                {futureWork.potentialArchitecture[selectedLayerIndex].role}
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
};
