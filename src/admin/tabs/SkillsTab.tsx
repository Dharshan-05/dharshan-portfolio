import React, { useState } from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { SkillItem } from '@/config/portfolio';
import { TextInput, TextAreaInput, SelectInput } from '../AdminInputs';
import { Cpu, Plus, Trash2, Filter } from 'lucide-react';

interface SkillsTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

const CATEGORY_OPTIONS = [
  { label: 'Languages', value: 'languages' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Database', value: 'database' },
  { label: 'AI & ML', value: 'ai_ml' },
  { label: 'Ecosystem', value: 'ecosystem' },
];

const STATUS_OPTIONS = [
  { label: 'WORKING WITH (Active Daily)', value: 'WORKING WITH' },
  { label: 'PROJECT EXPERIENCE (Implemented)', value: 'PROJECT EXPERIENCE' },
  { label: 'CURRENTLY EXPLORING (Active Research)', value: 'CURRENTLY EXPLORING' },
];

export const SkillsTab: React.FC<SkillsTabProps> = ({ data, onChange }) => {
  const capabilities = data.capabilities;
  const skills = capabilities.skills;
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [editingSkillId, setEditingSkillId] = useState<string | null>(skills[0]?.id || null);

  const filteredSkills = filterCategory === 'all'
    ? skills
    : skills.filter((s) => s.category === filterCategory);

  const currentSkill = skills.find((s) => s.id === editingSkillId) || skills[0];

  const handleUpdateCurrentSkill = (field: keyof SkillItem, value: unknown) => {
    if (!currentSkill) return;
    const updated = skills.map((s) => {
      if (s.id === currentSkill.id) {
        return { ...s, [field]: value };
      }
      return s;
    });

    onChange({
      ...data,
      capabilities: {
        ...capabilities,
        skills: updated as SkillItem[],
      },
    });
  };

  const handleAddSkill = () => {
    const newId = `skill-${Date.now()}`;
    const newSkill: SkillItem = {
      id: newId,
      name: 'New Technology',
      category: (filterCategory !== 'all' ? filterCategory : 'frontend') as SkillItem['category'],
      status: 'WORKING WITH',
      description: 'Technical capability description, practical architecture, and usage patterns.',
      projects: ['Personal Projects'],
    };

    onChange({
      ...data,
      capabilities: {
        ...capabilities,
        skills: [newSkill, ...skills],
      },
    });
    setEditingSkillId(newId);
  };

  const handleDeleteSkill = (id: string) => {
    const remaining = skills.filter((s) => s.id !== id);
    onChange({
      ...data,
      capabilities: {
        ...capabilities,
        skills: remaining,
      },
    });
    if (editingSkillId === id && remaining.length > 0) {
      setEditingSkillId(remaining[0].id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-silver-dim/15">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-crimson-laser" />
          <div>
            <h3 className="text-base font-display font-bold text-silver-specular">
              CAPABILITIES & SKILLS CONSTELLATION ({skills.length})
            </h3>
            <p className="text-xs font-mono text-silver-dim">
              Verified technical disciplines without arbitrary percentage progress bars.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddSkill}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular text-xs font-mono font-semibold hover:bg-crimson-vibrant transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD CAPABILITY</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-3.5 h-3.5 text-silver-dim shrink-0 ml-1" />
        <button
          type="button"
          onClick={() => setFilterCategory('all')}
          className={`px-3 py-1 rounded text-xs font-mono transition-colors shrink-0 ${
            filterCategory === 'all'
              ? 'bg-crimson-dark/40 border border-crimson-laser text-silver-specular font-bold'
              : 'border border-silver-dim/20 bg-black-surface text-silver-muted hover:text-silver-bright'
          }`}
        >
          ALL ({skills.length})
        </button>
        {CATEGORY_OPTIONS.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setFilterCategory(cat.value)}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors shrink-0 ${
              filterCategory === cat.value
                ? 'bg-crimson-dark/40 border border-crimson-laser text-silver-specular font-bold'
                : 'border border-silver-dim/20 bg-black-surface text-silver-muted hover:text-silver-bright'
            }`}
          >
            {cat.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Master-Detail Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List Column (5 cols) */}
        <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {filteredSkills.map((skill) => {
            const isSelected = skill.id === currentSkill?.id;
            return (
              <div
                key={skill.id}
                onClick={() => setEditingSkillId(skill.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-crimson-laser bg-crimson-dark/15 shadow-[0_0_15px_rgba(220,20,60,0.2)]'
                    : 'border-silver-dim/15 bg-black-surface/50 hover:border-silver-dim/40'
                }`}
              >
                <div className="space-y-1 truncate pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-display font-bold text-silver-specular truncate">
                      {skill.name}
                    </span>
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border border-silver-dim/15 bg-black-deep text-silver-dim">
                      {skill.category}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-crimson-laser font-semibold truncate">
                    {skill.status}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteSkill(skill.id);
                  }}
                  className="p-1.5 text-silver-dim hover:text-crimson-laser transition-colors shrink-0"
                  title="Delete capability"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Right Detail Column (7 cols) */}
        {currentSkill ? (
          <div className="lg:col-span-7 p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <span className="text-xs font-mono text-silver-dim uppercase">
                CAPABILITY INSPECTOR // ID: {currentSkill.id}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-crimson-laser/40 bg-crimson-dark/20 text-crimson-laser font-bold">
                {currentSkill.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="TECHNOLOGY NAME"
                value={currentSkill.name}
                onChange={(val) => handleUpdateCurrentSkill('name', val)}
                placeholder="e.g. React 19"
              />

              <SelectInput
                label="DISCIPLINE CATEGORY"
                value={currentSkill.category}
                options={CATEGORY_OPTIONS}
                onChange={(val) => handleUpdateCurrentSkill('category', val)}
              />
            </div>

            <SelectInput
              label="PROFICIENCY CLASSIFICATION"
              value={currentSkill.status}
              options={STATUS_OPTIONS}
              onChange={(val) => handleUpdateCurrentSkill('status', val)}
              description="Truthful qualification without fake percentages"
            />

            <TextAreaInput
              label="TECHNICAL DESCRIPTION & SCOPE"
              value={currentSkill.description}
              onChange={(val) => handleUpdateCurrentSkill('description', val)}
              rows={4}
              description="Detailed application context and operational understanding"
            />

            <TextInput
              label="ASSOCIATED REPOSITORIES & PROJECTS"
              value={(currentSkill.projects || []).join(', ')}
              onChange={(val) =>
                handleUpdateCurrentSkill(
                  'projects',
                  val.split(',').map((p) => p.trim()).filter(Boolean)
                )
              }
              description="Comma-separated project titles where this tech is used"
              placeholder="e.g. PayPilot-AI, TriMonarch ERP"
            />
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs font-mono text-silver-dim border border-silver-dim/15 rounded-2xl bg-black-surface/20">
            No capability selected. Click on a technology or add a new one.
          </div>
        )}
      </div>
    </div>
  );
};
