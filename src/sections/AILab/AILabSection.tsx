import React, { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Sparkles, Info, CheckCircle2, Cpu, Database, Network, Bot, ShieldCheck } from 'lucide-react';
import { playMetallicTick, playCrimsonPulse, initAudio } from '@/utils/audio';

const LAB_ICONS = {
  LLM: Cpu,
  RAG: Database,
  MCP: Network,
  AGENTS: Bot,
  AUTOMATION: ShieldCheck,
};

export const AILabSection: React.FC = () => {
  const { aiLab } = usePortfolio();
  const [selectedExplorationId, setSelectedExplorationId] = useState<string>(aiLab.explorations[0].id);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);

  const currentExploration =
    aiLab.explorations.find((e) => e.id === selectedExplorationId) || aiLab.explorations[0];

  const handleSelectExploration = (id: string) => {
    initAudio();
    playMetallicTick(1300, 0.03);
    setSelectedExplorationId(id);
    setActiveNodeIndex(0);
  };

  const handleSelectNode = (idx: number) => {
    initAudio();
    playCrimsonPulse();
    setActiveNodeIndex(idx);
  };

  return (
    <section
      id="ai-lab"
      aria-label="AI Lab Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-crimson-dark/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="04"
        eyebrow="EXPERIMENTAL LAB"
        title={aiLab.mainHeading}
        subtitle={aiLab.subHeading}
      />

      {/* Exploration Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
        {aiLab.explorations.map((exp) => {
          const Icon = LAB_ICONS[exp.type as keyof typeof LAB_ICONS] || Sparkles;
          const isSelected = selectedExplorationId === exp.id;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => handleSelectExploration(exp.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-crimson-vibrant/60 bg-crimson-dark/20 text-silver-specular shadow-[0_0_20px_rgba(220,20,60,0.25)]'
                  : 'border-silver-dim/15 bg-black-deep/70 text-silver-subtle hover:text-silver-bright hover:border-silver-dim/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${isSelected ? 'text-crimson-laser' : 'text-silver-dim'}`} />
                <span className="text-[10px] font-mono text-silver-dim font-bold">{exp.type}</span>
              </div>
              <div className="text-xs sm:text-sm font-display font-bold truncate">
                {exp.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Exploration Interactive Stage */}
      <GlassPanel variant="obsidian" className="p-8 sm:p-12 border-silver-dim/20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-silver-dim/15 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded border border-crimson-vibrant/40 bg-crimson-dark/20 text-crimson-laser font-mono text-[10px] font-bold uppercase tracking-wider">
                EXPLORATION // {currentExploration.type}
              </span>
              <span className="text-xs font-mono text-silver-dim">
                CONCEPTUAL WORKFLOW MODEL
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-silver-specular text-metallic">
              {currentExploration.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-silver-subtle">
              {currentExploration.tagline}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-silver-dim/20 bg-black-surface text-[11px] font-mono text-silver-muted shrink-0">
            <Info className="w-3.5 h-3.5 text-crimson-laser" />
            <span>INTERACTIVE ARCHITECTURE VISUALIZATION</span>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="text-silver-bright text-sm sm:text-base font-sans leading-relaxed max-w-4xl">
          {currentExploration.description}
        </p>

        {/* Interactive Architecture Flow Diagram */}
        <div className="pt-4 space-y-4">
          <div className="text-xs font-mono text-silver-dim uppercase tracking-wider flex items-center justify-between">
            <span>PIPELINE NODES (CLICK ANY NODE TO INSPECT ROLE):</span>
            <span className="text-crimson-laser font-bold">
              STEP {activeNodeIndex + 1} OF {currentExploration.interactiveNodes.length}
            </span>
          </div>

          {/* Node Flow Track */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {currentExploration.interactiveNodes.map((node, idx) => {
              const isActive = activeNodeIndex === idx;
              return (
                <div
                  key={node.id}
                  onClick={() => handleSelectNode(idx)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                    isActive
                      ? 'border-crimson-laser bg-crimson-dark/25 shadow-[0_0_20px_rgba(220,20,60,0.3)]'
                      : 'border-silver-dim/15 bg-black-deep/60 hover:border-silver-dim/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-mono font-bold ${
                        isActive ? 'text-crimson-laser' : 'text-silver-dim'
                      }`}
                    >
                      NODE 0{idx + 1}
                    </span>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-crimson-laser animate-ping" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-silver-dim/40" />
                    )}
                  </div>
                  <div className="text-sm font-display font-bold text-silver-bright mb-1">
                    {node.label}
                  </div>
                  <div className="text-[11px] font-mono text-silver-muted truncate">
                    {node.role}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Node Inspector Banner */}
          <div className="p-5 rounded-xl border border-silver-dim/20 bg-black-surface/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-crimson-laser font-bold">
                  ACTIVE NODE //
                </span>
                <span className="text-sm font-display font-bold text-silver-specular">
                  {currentExploration.interactiveNodes[activeNodeIndex]?.label}
                </span>
              </div>
              <p className="text-xs text-silver-subtle font-sans">
                {currentExploration.interactiveNodes[activeNodeIndex]?.role}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-silver-dim/20 bg-black-deep text-xs font-mono text-silver-dim shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-crimson-laser" />
              <span>DETERMINISTIC BEHAVIOR</span>
            </div>
          </div>
        </div>

        {/* Conceptual Transparency Disclaimer */}
        <div className="pt-4 border-t border-silver-dim/10 text-xs font-mono text-silver-dim flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson-vibrant" />
          <span>
            Lab diagrams illustrate architectural principles, verified workflow patterns, and ongoing conceptual software experiments.
          </span>
        </div>
      </GlassPanel>
    </section>
  );
};
