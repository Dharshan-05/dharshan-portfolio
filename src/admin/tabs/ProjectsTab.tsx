import React, { useState } from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { FeaturedProjectItem } from '@/config/portfolio';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { FolderGit2, Plus, Trash2, Code2 } from 'lucide-react';

interface ProjectsTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({ data, onChange }) => {
  const featured = data.featuredProjects;
  const [selectedProjectId, setSelectedProjectId] = useState<string>(featured[0]?.id || '');

  const currentProject = featured.find((p) => p.id === selectedProjectId) || featured[0];

  const handleUpdateProjectField = (field: keyof FeaturedProjectItem, value: unknown) => {
    if (!currentProject) return;
    const updated = featured.map((p) => {
      if (p.id === currentProject.id) {
        return { ...p, [field]: value };
      }
      return p;
    });
    onChange({ ...data, featuredProjects: updated });
  };

  const handleUpdateCaseStudy = (field: keyof FeaturedProjectItem['caseStudy'], value: string) => {
    if (!currentProject) return;
    const updatedCaseStudy = {
      ...currentProject.caseStudy,
      [field]: value,
    };
    handleUpdateProjectField('caseStudy', updatedCaseStudy);
  };

  const handleAddProject = () => {
    const newId = `project-${Date.now()}`;
    const newProject: FeaturedProjectItem = {
      id: newId,
      title: 'NEW ENGINEERING SHOWCASE',
      headline: 'SYSTEM ARCHITECTURE & CAPABILITY SUMMARY.',
      category: 'FULL-STACK / AI PLATFORM',
      shortDescription: 'Comprehensive overview of the newly engineered system and architectural guarantees.',
      tags: ['TypeScript', 'React', 'Node.js'],
      status: 'VERIFIED REPOSITORY CODE',
      technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
      githubUrl: 'https://github.com/Dharshan-05',
      metrics: [
        { label: 'TEST SUITE', value: 'Passing', note: 'Automated test suite' },
      ],
      caseStudy: {
        idea: 'Core motivation and target problem domain.',
        experience: 'User journey, interaction states, and client ergonomics.',
        architecture: 'System boundary, service orchestration, and data lifecycle.',
        engineering: 'Implementation details, data structures, and algorithmic patterns.',
        qualityAndSecurity: 'Zero unauthenticated state mutations and security gates.',
        status: 'Operational prototype verified against repository commits.',
      },
      verifiedDetails: ['Audited against source repository commits.'],
    };

    onChange({
      ...data,
      featuredProjects: [...featured, newProject],
    });
    setSelectedProjectId(newId);
  };

  const handleDeleteProject = (id: string) => {
    const remaining = featured.filter((p) => p.id !== id);
    onChange({ ...data, featuredProjects: remaining });
    if (selectedProjectId === id && remaining.length > 0) {
      setSelectedProjectId(remaining[0].id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-silver-dim/15">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-crimson-laser" />
          <div>
            <h3 className="text-base font-display font-bold text-silver-specular">
              FEATURED ENGINEERING SHOWCASE ({featured.length})
            </h3>
            <p className="text-xs font-mono text-silver-dim">
              Curated architectural exhibits with 6-part deep case studies and verified test metrics.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddProject}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular text-xs font-mono font-semibold hover:bg-crimson-vibrant transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD FEATURED PROJECT</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Project Selector Left Column (4 cols) */}
        <div className="lg:col-span-4 space-y-2 max-h-[700px] overflow-y-auto pr-1">
          {featured.map((proj, idx) => {
            const isSelected = proj.id === currentProject?.id;
            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-crimson-laser bg-crimson-dark/15 shadow-[0_0_15px_rgba(220,20,60,0.2)]'
                    : 'border-silver-dim/15 bg-black-surface/50 hover:border-silver-dim/40'
                }`}
              >
                <div className="space-y-1 truncate pr-2">
                  <div className="text-[10px] font-mono text-crimson-laser font-semibold">
                    EXHIBIT 0{idx + 1}
                  </div>
                  <div className="text-xs font-display font-bold text-silver-specular truncate">
                    {proj.title}
                  </div>
                  <div className="text-[10px] font-mono text-silver-dim truncate">
                    {proj.category}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteProject(proj.id);
                  }}
                  className="p-1.5 text-silver-dim hover:text-crimson-laser transition-colors shrink-0"
                  title="Delete exhibit"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Project Editor Right Column (8 cols) */}
        {currentProject ? (
          <div className="lg:col-span-8 p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <span className="text-xs font-mono text-silver-dim uppercase">
                DOSSIER EDITOR // {currentProject.id}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-crimson-laser/40 bg-crimson-dark/20 text-crimson-laser font-bold">
                {currentProject.category}
              </span>
            </div>

            {/* Core Identification */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="PROJECT TITLE"
                value={currentProject.title}
                onChange={(val) => handleUpdateProjectField('title', val)}
                placeholder="e.g. PayPilot-AI"
              />

              <TextInput
                label="CATEGORY"
                value={currentProject.category}
                onChange={(val) => handleUpdateProjectField('category', val)}
                placeholder="e.g. AI / COMMERCE ORCHESTRATION"
              />

              <TextInput
                label="HEADLINE"
                value={currentProject.headline}
                onChange={(val) => handleUpdateProjectField('headline', val)}
                placeholder="e.g. GOVERNED AGENTIC COMMERCE."
              />

              <TextInput
                label="VERIFICATION STATUS"
                value={currentProject.status}
                onChange={(val) => handleUpdateProjectField('status', val)}
                placeholder="e.g. VERIFIED REPOSITORY IMPLEMENTATION"
              />

              <TextInput
                label="GITHUB REPOSITORY URL"
                value={currentProject.githubUrl}
                onChange={(val) => handleUpdateProjectField('githubUrl', val)}
                placeholder="https://github.com/Dharshan-05/..."
                mono
              />

              <TextInput
                label="LIVE DEPLOYMENT URL (OPTIONAL)"
                value={currentProject.liveUrl || ''}
                onChange={(val) => handleUpdateProjectField('liveUrl', val || undefined)}
                placeholder="Leave blank if no live deployment"
                mono
              />
            </div>

            <TextAreaInput
              label="SHORT OVERVIEW (PUBLIC CARD COPY)"
              value={currentProject.shortDescription}
              onChange={(val) => handleUpdateProjectField('shortDescription', val)}
              rows={3}
              description="Displayed directly on the project card in the exhibition gallery"
            />

            <TextInput
              label="TAGS (COMMA-SEPARATED)"
              value={(currentProject.tags || []).join(', ')}
              onChange={(val) =>
                handleUpdateProjectField(
                  'tags',
                  val.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
              mono
            />

            <TextInput
              label="TECHNOLOGY STACK (COMMA-SEPARATED)"
              value={(currentProject.technologies || []).join(', ')}
              onChange={(val) =>
                handleUpdateProjectField(
                  'technologies',
                  val.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
              mono
            />

            {/* 6-Part Case Study Dossier */}
            <div className="pt-4 border-t border-silver-dim/15 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
                <Code2 className="w-4 h-4 text-crimson-laser" />
                <span>CASE STUDY DOSSIER SPECIFICATION (MODAL DEEP-DIVE)</span>
              </div>

              <TextAreaInput
                label="1. THE IDEA"
                value={currentProject.caseStudy?.idea || ''}
                onChange={(val) => handleUpdateCaseStudy('idea', val)}
                rows={3}
              />

              <TextAreaInput
                label="2. THE EXPERIENCE"
                value={currentProject.caseStudy?.experience || ''}
                onChange={(val) => handleUpdateCaseStudy('experience', val)}
                rows={3}
              />

              <TextAreaInput
                label="3. THE ARCHITECTURE"
                value={currentProject.caseStudy?.architecture || ''}
                onChange={(val) => handleUpdateCaseStudy('architecture', val)}
                rows={3}
                mono
              />

              <TextAreaInput
                label="4. THE ENGINEERING"
                value={currentProject.caseStudy?.engineering || ''}
                onChange={(val) => handleUpdateCaseStudy('engineering', val)}
                rows={3}
              />

              <TextAreaInput
                label="5. QUALITY & SECURITY"
                value={currentProject.caseStudy?.qualityAndSecurity || ''}
                onChange={(val) => handleUpdateCaseStudy('qualityAndSecurity', val)}
                rows={3}
              />

              <TextInput
                label="6. REPOSITORY AUDIT STATUS"
                value={currentProject.caseStudy?.status || ''}
                onChange={(val) => handleUpdateCaseStudy('status', val)}
              />
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 p-12 text-center text-xs font-mono text-silver-dim border border-silver-dim/15 rounded-2xl bg-black-surface/20">
            No featured project selected.
          </div>
        )}
      </div>
    </div>
  );
};
