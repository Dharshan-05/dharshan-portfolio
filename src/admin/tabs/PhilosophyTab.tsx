import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { Target, Layers } from 'lucide-react';

interface PhilosophyTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const PhilosophyTab: React.FC<PhilosophyTabProps> = ({ data, onChange }) => {
  const philosophy = data.philosophy;

  const handleUpdatePillar = (index: number, field: string, value: string) => {
    const updated = [...philosophy];
    updated[index] = { ...updated[index], [field]: value };
    onChange({
      ...data,
      philosophy: updated,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-silver-dim/15">
        <Target className="w-5 h-5 text-crimson-laser" />
        <div>
          <h3 className="text-base font-display font-bold text-silver-specular">
            ENGINEERING PHILOSOPHY PILLARS (04)
          </h3>
          <p className="text-xs font-mono text-silver-dim">
            The foundational engineering beliefs that structure how software is engineered and reasoned about.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {philosophy.map((pillar, index) => (
          <div
            key={pillar.number}
            className="p-6 rounded-xl border border-silver-dim/20 bg-black-surface/50 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-crimson-dark/30 border border-crimson-laser/30 text-crimson-laser font-bold">
                PILLAR {pillar.number}
              </span>
              <span className="text-xs font-mono text-silver-dim">
                CORE PRINCIPLE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="PILLAR TITLE"
                value={pillar.title}
                onChange={(val) => handleUpdatePillar(index, 'title', val)}
                placeholder="e.g. BUILD WITH PURPOSE"
              />
              <TextInput
                label="SUMMARY MOTTO"
                value={pillar.summary}
                onChange={(val) => handleUpdatePillar(index, 'summary', val)}
                placeholder="e.g. Technology should solve actual problems."
              />
            </div>

            <TextAreaInput
              label="EXHAUSTIVE DETAIL & RATIONALE"
              value={pillar.detail}
              onChange={(val) => handleUpdatePillar(index, 'detail', val)}
              rows={3}
              description="Elaborated engineering stance displayed on hover/focus"
            />
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-silver-dim/15 bg-black-surface/30 flex items-center gap-3">
        <Layers className="w-4 h-4 text-crimson-laser shrink-0" />
        <span className="text-xs font-mono text-silver-dim">
          Maintains the 4 structured architectural tenets presented in Chapter 01 (Identity & Philosophy).
        </span>
      </div>
    </div>
  );
};
