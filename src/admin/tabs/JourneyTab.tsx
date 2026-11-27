import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput, SelectInput, ToggleInput } from '../AdminInputs';
import { Calendar, Plus, Trash2 } from 'lucide-react';

interface JourneyTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

const MILESTONE_TYPES = [
  { label: 'ACADEMIC', value: 'ACADEMIC' },
  { label: 'EXPLORATION', value: 'EXPLORATION' },
  { label: 'WORKSHOP', value: 'WORKSHOP' },
];

export const JourneyTab: React.FC<JourneyTabProps> = ({ data, onChange }) => {
  const journey = data.journey;
  const milestones = journey.milestones;

  const updateJourneyHeadings = (field: 'mainHeading' | 'supportingText', value: string) => {
    onChange({
      ...data,
      journey: {
        ...journey,
        [field]: value,
      },
    });
  };

  const handleUpdateMilestone = (idx: number, field: string, val: unknown) => {
    const updated = [...milestones];
    updated[idx] = { ...updated[idx], [field]: val };
    onChange({
      ...data,
      journey: {
        ...journey,
        milestones: updated as typeof milestones,
      },
    });
  };

  const handleAddMilestone = () => {
    const newMilestone = {
      year: new Date().getFullYear().toString(),
      period: 'Present Period',
      title: 'New Engineering Milestone',
      organization: 'Independent / Academic',
      description: 'Milestone description and demonstrated engineering competence.',
      verified: true,
      type: 'EXPLORATION',
    };
    onChange({
      ...data,
      journey: {
        ...journey,
        milestones: [...milestones, newMilestone],
      },
    });
  };

  const handleDeleteMilestone = (idx: number) => {
    const updated = milestones.filter((_, i) => i !== idx);
    onChange({
      ...data,
      journey: {
        ...journey,
        milestones: updated,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-silver-dim/15">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-crimson-laser" />
          <div>
            <h3 className="text-base font-display font-bold text-silver-specular">
              CHRONOLOGICAL ENGINEERING SPINE ({milestones.length})
            </h3>
            <p className="text-xs font-mono text-silver-dim">
              Verified timeline tracking academic start (2024), Dev Days workshop (2025), project milestones (2026), and expected graduation (2027).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddMilestone}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular text-xs font-mono font-semibold hover:bg-crimson-vibrant transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD MILESTONE</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput
          label="SECTION MAIN HEADING"
          value={journey.mainHeading}
          onChange={(val) => updateJourneyHeadings('mainHeading', val)}
          placeholder="ALWAYS BUILDING. ALWAYS LEARNING."
        />
        <TextInput
          label="SECTION SUBTITLE"
          value={journey.supportingText}
          onChange={(val) => updateJourneyHeadings('supportingText', val)}
          placeholder="Chronological timeline of academic milestones..."
        />
      </div>

      <div className="space-y-4 pt-4 border-t border-silver-dim/15">
        {milestones.map((milestone, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-silver-dim/20 bg-black-deep/60 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono border border-crimson-laser/40 bg-crimson-dark/20 text-crimson-laser font-bold">
                  {milestone.year}
                </span>
                <span className="text-xs font-display font-bold text-silver-specular">
                  {milestone.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteMilestone(idx)}
                className="p-1.5 text-silver-dim hover:text-crimson-laser transition-colors"
                title="Delete milestone"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <TextInput
                label="YEAR / PERIOD"
                value={milestone.period}
                onChange={(val) => handleUpdateMilestone(idx, 'period', val)}
                mono
              />
              <TextInput
                label="ORGANIZATION / CAMPUS"
                value={milestone.organization}
                onChange={(val) => handleUpdateMilestone(idx, 'organization', val)}
              />
              <SelectInput
                label="MILESTONE TYPE"
                value={milestone.type}
                options={MILESTONE_TYPES}
                onChange={(val) => handleUpdateMilestone(idx, 'type', val)}
              />
            </div>

            <TextInput
              label="MILESTONE TITLE"
              value={milestone.title}
              onChange={(val) => handleUpdateMilestone(idx, 'title', val)}
            />

            <TextAreaInput
              label="DESCRIPTION"
              value={milestone.description}
              onChange={(val) => handleUpdateMilestone(idx, 'description', val)}
              rows={2}
            />

            <ToggleInput
              label="VERIFIED CREDENTIAL BADGE"
              checked={milestone.verified}
              onChange={(val) => handleUpdateMilestone(idx, 'verified', val)}
              description="Displays a verified shield badge on the timeline node"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
