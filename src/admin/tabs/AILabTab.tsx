import React, { useState } from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { Network, Plus, Trash2, Cpu } from 'lucide-react';

interface AILabTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const AILabTab: React.FC<AILabTabProps> = ({ data, onChange }) => {
  const aiLab = data.aiLab;
  const explorations = aiLab.explorations;
  const [selectedExplorationId, setSelectedExplorationId] = useState<string>(explorations[0]?.id || '');

  const currentExploration = explorations.find((e) => e.id === selectedExplorationId) || explorations[0];

  const updateLabHeadings = (field: 'mainHeading' | 'subHeading', value: string) => {
    onChange({
      ...data,
      aiLab: {
        ...aiLab,
        [field]: value,
      },
    });
  };

  const handleUpdateExploration = (field: string, value: unknown) => {
    if (!currentExploration) return;
    const updated = explorations.map((e) => {
      if (e.id === currentExploration.id) {
        return { ...e, [field]: value };
      }
      return e;
    });
    onChange({
      ...data,
      aiLab: {
        ...aiLab,
        explorations: updated as typeof explorations,
      },
    });
  };

  const handleUpdateNode = (nodeIdx: number, field: 'label' | 'role', val: string) => {
    if (!currentExploration) return;
    const updatedNodes = [...(currentExploration.interactiveNodes || [])];
    updatedNodes[nodeIdx] = {
      ...updatedNodes[nodeIdx],
      [field]: val,
    };
    handleUpdateExploration('interactiveNodes', updatedNodes);
  };

  const handleAddNode = () => {
    if (!currentExploration) return;
    const currentNodes = currentExploration.interactiveNodes || [];
    const newNode = {
      id: `node-${Date.now()}`,
      label: 'New Pipeline Stage',
      role: 'Description of transformation or logic',
    };
    handleUpdateExploration('interactiveNodes', [...currentNodes, newNode]);
  };

  const handleDeleteNode = (idx: number) => {
    if (!currentExploration) return;
    const updatedNodes = (currentExploration.interactiveNodes || []).filter((_, i) => i !== idx);
    handleUpdateExploration('interactiveNodes', updatedNodes);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-silver-dim/15">
        <Network className="w-5 h-5 text-crimson-laser" />
        <div>
          <h3 className="text-base font-display font-bold text-silver-specular">
            AI LAB & INTERACTIVE PIPELINES ({explorations.length})
          </h3>
          <p className="text-xs font-mono text-silver-dim">
            Interactive conceptual exploration pipelines demonstrating modern LLM attention, RAG, MCP, and multi-agent coordination.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput
          label="SECTION MAIN HEADING"
          value={aiLab.mainHeading}
          onChange={(val) => updateLabHeadings('mainHeading', val)}
          placeholder="EXPLORING THE NEXT LAYER OF SOFTWARE."
        />
        <TextInput
          label="SECTION SUBTITLE"
          value={aiLab.subHeading}
          onChange={(val) => updateLabHeadings('subHeading', val)}
          placeholder="I am interested in how AI can move beyond isolated prompts..."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-4 border-t border-silver-dim/15">
        {/* Explorations list (4 cols) */}
        <div className="lg:col-span-4 space-y-2">
          {explorations.map((exp, idx) => {
            const isSelected = exp.id === currentExploration?.id;
            return (
              <div
                key={exp.id}
                onClick={() => setSelectedExplorationId(exp.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-crimson-laser bg-crimson-dark/15 shadow-[0_0_15px_rgba(220,20,60,0.2)]'
                    : 'border-silver-dim/15 bg-black-surface/50 hover:border-silver-dim/40'
                }`}
              >
                <div className="text-[10px] font-mono text-crimson-laser font-semibold">
                  PIPELINE 0{idx + 1} • {exp.type}
                </div>
                <div className="text-xs font-display font-bold text-silver-specular truncate mt-0.5">
                  {exp.title}
                </div>
                <div className="text-[10px] font-mono text-silver-dim truncate">
                  {exp.tagline}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected exploration editor (8 cols) */}
        {currentExploration ? (
          <div className="lg:col-span-8 p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <span className="text-xs font-mono text-silver-dim uppercase">
                EXPLORATION ARCHITECTURE // {currentExploration.id}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-crimson-laser/40 bg-crimson-dark/20 text-crimson-laser font-bold">
                {currentExploration.type}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="PIPELINE TITLE"
                value={currentExploration.title}
                onChange={(val) => handleUpdateExploration('title', val)}
              />
              <TextInput
                label="SUBTITLE / TAGLINE"
                value={currentExploration.tagline}
                onChange={(val) => handleUpdateExploration('tagline', val)}
              />
            </div>

            <TextAreaInput
              label="CONCEPTUAL DESCRIPTION"
              value={currentExploration.description}
              onChange={(val) => handleUpdateExploration('description', val)}
              rows={3}
            />

            {/* Interactive Nodes / Pipeline Steps */}
            <div className="pt-4 border-t border-silver-dim/15 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
                  <Cpu className="w-4 h-4 text-crimson-laser" />
                  <span>INTERACTIVE PIPELINE STAGES ({currentExploration.interactiveNodes?.length || 0})</span>
                </div>
                <button
                  type="button"
                  onClick={handleAddNode}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-silver-dim/20 bg-black-surface text-[11px] font-mono text-silver-bright hover:border-crimson-laser transition-colors"
                >
                  <Plus className="w-3 h-3 text-crimson-laser" />
                  <span>ADD STAGE</span>
                </button>
              </div>

              <div className="space-y-2">
                {(currentExploration.interactiveNodes || []).map((node, nodeIdx) => (
                  <div
                    key={node.id}
                    className="p-3 rounded-lg border border-silver-dim/15 bg-black-surface/40 flex items-center gap-3"
                  >
                    <span className="text-[10px] font-mono text-crimson-laser font-bold shrink-0">
                      #{nodeIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={node.label}
                      onChange={(e) => handleUpdateNode(nodeIdx, 'label', e.target.value)}
                      placeholder="Stage Name"
                      className="w-1/3 px-2 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-specular text-xs font-mono focus:border-crimson-laser focus:outline-none"
                    />
                    <input
                      type="text"
                      value={node.role}
                      onChange={(e) => handleUpdateNode(nodeIdx, 'role', e.target.value)}
                      placeholder="Stage Function / Role"
                      className="flex-1 px-2 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-bright text-xs font-sans focus:border-crimson-laser focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteNode(nodeIdx)}
                      className="p-1 text-silver-dim hover:text-crimson-laser transition-colors shrink-0"
                      title="Remove stage"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
