import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { AlertTriangle, Layers, Plus, Trash2, Cpu } from 'lucide-react';

interface FutureWorkTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const FutureWorkTab: React.FC<FutureWorkTabProps> = ({ data, onChange }) => {
  const futureWork = data.futureWork;
  const layers = futureWork.potentialArchitecture;
  const foundations = futureWork.technicalFoundation;

  const updateFutureWorkField = (field: keyof typeof futureWork, value: unknown) => {
    onChange({
      ...data,
      futureWork: {
        ...futureWork,
        [field]: value,
      },
    });
  };

  const handleUpdateLayer = (idx: number, field: 'layer' | 'title' | 'role', val: string) => {
    const updated = [...layers];
    updated[idx] = { ...updated[idx], [field]: val };
    updateFutureWorkField('potentialArchitecture', updated);
  };

  const handleAddLayer = () => {
    const newLayerNum = (layers.length + 1).toString().padStart(2, '0');
    const newLayer = {
      layer: newLayerNum,
      title: 'NEW ARCHITECTURAL LAYER',
      role: 'Description of architectural boundary and state guarantees',
    };
    updateFutureWorkField('potentialArchitecture', [...layers, newLayer]);
  };

  const handleDeleteLayer = (idx: number) => {
    const updated = layers.filter((_, i) => i !== idx);
    updateFutureWorkField('potentialArchitecture', updated);
  };

  const handleUpdateFoundations = (val: string) => {
    const items = val.split('\n').map((s) => s.trim()).filter(Boolean);
    updateFutureWorkField('technicalFoundation', items);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-silver-dim/15">
        <AlertTriangle className="w-5 h-5 text-crimson-laser" />
        <div>
          <h3 className="text-base font-display font-bold text-silver-specular">
            FUTURE WORK // AI COMPANY OS ARCHITECTURE
          </h3>
          <p className="text-xs font-mono text-silver-dim">
            Transparently delineated prospective architecture for autonomous enterprise multi-agent coordination.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput
          label="PROJECT TITLE"
          value={futureWork.projectTitle}
          onChange={(val) => updateFutureWorkField('projectTitle', val)}
          placeholder="AI COMPANY OS"
        />

        <TextInput
          label="HEADLINE"
          value={futureWork.headline}
          onChange={(val) => updateFutureWorkField('headline', val)}
          placeholder="A VISION FOR A MULTI-AGENT ENTERPRISE OPERATING SYSTEM."
        />

        <TextInput
          label="STATUS BADGE"
          value={futureWork.status}
          onChange={(val) => updateFutureWorkField('status', val)}
          mono
        />

        <TextInput
          label="MANDATORY TRUTH WARNING BANNER"
          value={futureWork.isFutureWorkNotice}
          onChange={(val) => updateFutureWorkField('isFutureWorkNotice', val)}
          description="Strictly informs users this is future architectural exploration"
          mono
        />
      </div>

      <TextAreaInput
        label="EXHAUSTIVE ARCHITECTURAL ESSAY"
        value={futureWork.description}
        onChange={(val) => updateFutureWorkField('description', val)}
        rows={6}
        description="Comprehensive narrative outlining departments, human founder oversight, and DAG execution"
      />

      {/* Layer Architecture DAG */}
      <div className="p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
            <Layers className="w-4 h-4 text-crimson-laser" />
            <span>POTENTIAL ARCHITECTURE LAYERS ({layers.length})</span>
          </div>
          <button
            type="button"
            onClick={handleAddLayer}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-crimson-laser transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-crimson-laser" />
            <span>ADD LAYER</span>
          </button>
        </div>

        <div className="space-y-3">
          {layers.map((layer, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-silver-dim/15 bg-black-surface/50 flex flex-col md:flex-row items-start md:items-center gap-3 justify-between"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded border border-crimson-laser/40 bg-crimson-dark/30 text-crimson-laser text-[10px] font-mono font-bold">
                  LAYER {layer.layer}
                </span>
                <input
                  type="text"
                  value={layer.title}
                  onChange={(e) => handleUpdateLayer(idx, 'title', e.target.value)}
                  placeholder="Layer Title"
                  className="px-2 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-specular text-xs font-display font-bold focus:border-crimson-laser focus:outline-none"
                />
              </div>

              <input
                type="text"
                value={layer.role}
                onChange={(e) => handleUpdateLayer(idx, 'role', e.target.value)}
                placeholder="Layer Responsibilities & Boundary"
                className="flex-1 w-full px-2 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-bright text-xs font-sans focus:border-crimson-laser focus:outline-none"
              />

              <button
                type="button"
                onClick={() => handleDeleteLayer(idx)}
                className="p-1.5 text-silver-dim hover:text-crimson-laser transition-colors"
                title="Remove layer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Foundations List */}
      <div className="p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
          <Cpu className="w-4 h-4 text-crimson-laser" />
          <span>TECHNICAL FOUNDATIONS (ONE PER LINE)</span>
        </div>
        <TextAreaInput
          label="TECHNOLOGY INVARIANTS & RUNTIMES"
          value={foundations.join('\n')}
          onChange={handleUpdateFoundations}
          rows={5}
          mono
          description="Runtimes, database persistence, and protocol boundaries"
        />
      </div>
    </div>
  );
};
