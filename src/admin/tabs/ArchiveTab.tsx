import React, { useState } from 'react';
import { PortfolioData, TechnicalArchiveItem } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput, ToggleInput } from '../AdminInputs';
import { Archive, Plus, Trash2, FolderGit2 } from 'lucide-react';

interface ArchiveTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({ data, onChange }) => {
  const archive = data.technicalArchive;
  const [selectedRepoId, setSelectedRepoId] = useState<string>(archive[0]?.id || '');

  const currentRepo = archive.find((r) => r.id === selectedRepoId) || archive[0];

  const handleUpdateRepoField = (field: keyof TechnicalArchiveItem, value: unknown) => {
    if (!currentRepo) return;
    const updated = archive.map((r) => {
      if (r.id === currentRepo.id) {
        return { ...r, [field]: value };
      }
      return r;
    });
    onChange({ ...data, technicalArchive: updated });
  };

  const handleAddRepo = () => {
    const newId = `repo-${Date.now()}`;
    const newRepo: TechnicalArchiveItem = {
      id: newId,
      name: 'new-repository-name',
      description: 'Repository description and technical focus.',
      technologies: ['Python', 'FastAPI'],
      url: 'https://github.com/Dharshan-05',
      isArchived: false,
    };
    onChange({ ...data, technicalArchive: [...archive, newRepo] });
    setSelectedRepoId(newId);
  };

  const handleDeleteRepo = (id: string) => {
    const remaining = archive.filter((r) => r.id !== id);
    onChange({ ...data, technicalArchive: remaining });
    if (selectedRepoId === id && remaining.length > 0) {
      setSelectedRepoId(remaining[0].id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-silver-dim/15">
        <div className="flex items-center gap-2">
          <Archive className="w-5 h-5 text-crimson-laser" />
          <div>
            <h3 className="text-base font-display font-bold text-silver-specular">
              TECHNICAL REPOSITORY ARCHIVE ({archive.length})
            </h3>
            <p className="text-xs font-mono text-silver-dim">
              Secondary engineering projects, data pipelines, and foundational repositories from github.com/Dharshan-05.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddRepo}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular text-xs font-mono font-semibold hover:bg-crimson-vibrant transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD REPOSITORY</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Repo List Column (5 cols) */}
        <div className="lg:col-span-5 space-y-2 max-h-[650px] overflow-y-auto pr-1">
          {archive.map((repo, idx) => {
            const isSelected = repo.id === currentRepo?.id;
            return (
              <div
                key={repo.id}
                onClick={() => setSelectedRepoId(repo.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-crimson-laser bg-crimson-dark/15 shadow-[0_0_15px_rgba(220,20,60,0.2)]'
                    : 'border-silver-dim/15 bg-black-surface/50 hover:border-silver-dim/40'
                }`}
              >
                <div className="space-y-1 truncate pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-silver-specular truncate">
                      {repo.name}
                    </span>
                    {repo.isArchived && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-crimson-dark/30 text-crimson-laser border border-crimson-laser/30">
                        ARCHIVED
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-mono text-silver-dim truncate">
                    REPO 0{idx + 1} • {(repo.technologies || []).slice(0, 2).join(', ')}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteRepo(repo.id);
                  }}
                  className="p-1.5 text-silver-dim hover:text-crimson-laser transition-colors shrink-0"
                  title="Delete repository entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Repo Editor Column (7 cols) */}
        {currentRepo ? (
          <div className="lg:col-span-7 p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/70 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
              <span className="text-xs font-mono text-silver-dim uppercase">
                REPOSITORY CONFIGURATION // {currentRepo.id}
              </span>
              <a
                href={currentRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono text-silver-subtle hover:text-crimson-laser flex items-center gap-1"
              >
                <FolderGit2 className="w-3 h-3 text-crimson-laser" />
                <span>OPEN GITHUB ↗</span>
              </a>
            </div>

            <TextInput
              label="REPOSITORY SLUG / NAME"
              value={currentRepo.name}
              onChange={(val) => handleUpdateRepoField('name', val)}
              placeholder="e.g. AetherEDA-Studio"
              mono
            />

            <TextInput
              label="PUBLIC GITHUB URL"
              value={currentRepo.url}
              onChange={(val) => handleUpdateRepoField('url', val)}
              placeholder="https://github.com/Dharshan-05/..."
              mono
            />

            <TextAreaInput
              label="REPOSITORY DESCRIPTION"
              value={currentRepo.description}
              onChange={(val) => handleUpdateRepoField('description', val)}
              rows={3}
              description="Technical purpose and data processing context"
            />

            <TextInput
              label="TECHNOLOGY TAGS (COMMA-SEPARATED)"
              value={(currentRepo.technologies || []).join(', ')}
              onChange={(val) =>
                handleUpdateRepoField(
                  'technologies',
                  val.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
              description="Key languages and frameworks used in this repo"
              mono
            />

            <ToggleInput
              label="MARK AS ARCHIVED / EARLY PRACTICE"
              checked={Boolean(currentRepo.isArchived)}
              onChange={(checked) => handleUpdateRepoField('isArchived', checked)}
              description="Displays an ARCHIVED badge to qualify early exploratory or foundational code truthfully"
            />
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs font-mono text-silver-dim border border-silver-dim/15 rounded-2xl bg-black-surface/20">
            No repository selected.
          </div>
        )}
      </div>
    </div>
  );
};
