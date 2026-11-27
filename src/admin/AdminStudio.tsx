import React, { useState } from 'react';
import { usePortfolioManager, PortfolioData } from '@/context/PortfolioContext';
import { BrandMonogram } from '@/components/branding/BrandMonogram';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { IdentityTab } from './tabs/IdentityTab';
import { AboutTab } from './tabs/AboutTab';
import { PhilosophyTab } from './tabs/PhilosophyTab';
import { SkillsTab } from './tabs/SkillsTab';
import { ProjectsTab } from './tabs/ProjectsTab';
import { ArchiveTab } from './tabs/ArchiveTab';
import { AILabTab } from './tabs/AILabTab';
import { FutureWorkTab } from './tabs/FutureWorkTab';
import { JourneyTab } from './tabs/JourneyTab';
import { ContactTab } from './tabs/ContactTab';
import { RawJsonTab } from './tabs/RawJsonTab';
import {
  Save,
  RotateCcw,
  ExternalLink,
  Lock,
  Compass,
  User,
  Target,
  Cpu,
  FolderGit2,
  Archive,
  Network,
  AlertTriangle,
  Calendar,
  Mail,
  FileCode,
  CheckCircle2,
} from 'lucide-react';
import { playMetallicTick, playCrimsonPulse, initAudio } from '@/utils/audio';

interface AdminStudioProps {
  onExit: () => void;
}

type TabKey =
  | 'identity'
  | 'about'
  | 'philosophy'
  | 'skills'
  | 'projects'
  | 'archive'
  | 'ailab'
  | 'future'
  | 'journey'
  | 'contact'
  | 'json';

interface TabItem {
  key: TabKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabItem[] = [
  { key: 'identity', label: 'IDENTITY', icon: Compass },
  { key: 'about', label: 'ABOUT & EDU', icon: User },
  { key: 'philosophy', label: 'PHILOSOPHY', icon: Target },
  { key: 'skills', label: 'CAPABILITIES', icon: Cpu },
  { key: 'projects', label: 'FEATURED PROJECTS', icon: FolderGit2 },
  { key: 'archive', label: 'TECH ARCHIVE', icon: Archive },
  { key: 'ailab', label: 'AI LAB', icon: Network },
  { key: 'future', label: 'FUTURE WORK', icon: AlertTriangle },
  { key: 'journey', label: 'JOURNEY', icon: Calendar },
  { key: 'contact', label: 'CONTACT & FOOTER', icon: Mail },
  { key: 'json', label: 'RAW JSON / EXPORT', icon: FileCode },
];

export const AdminStudio: React.FC<AdminStudioProps> = ({ onExit }) => {
  const { portfolio, savePortfolio, resetToDefaults, isCustomized } = usePortfolioManager();

  // Local working copy before persisting
  const [workingData, setWorkingData] = useState<PortfolioData>(() =>
    JSON.parse(JSON.stringify(portfolio))
  );

  const [activeTab, setActiveTab] = useState<TabKey>('identity');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hasUnsavedChanges = JSON.stringify(workingData) !== JSON.stringify(portfolio);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSave = () => {
    initAudio();
    playMetallicTick(2000, 0.08);
    savePortfolio(workingData);
    showToast('ALL CHANGES SAVED TO LOCAL STORAGE & LIVE PORTFOLIO.');
  };

  const handleReset = () => {
    if (window.confirm('Reset all portfolio content to factory verified defaults? This will erase custom local edits.')) {
      initAudio();
      playCrimsonPulse();
      resetToDefaults();
      setWorkingData(JSON.parse(JSON.stringify(portfolio)));
      showToast('RESTORED TO VERIFIED MASTER DEFAULTS.');
    }
  };

  const handleLock = () => {
    initAudio();
    playCrimsonPulse();
    sessionStorage.removeItem('dharshan_sys_admin_authenticated');
    onExit();
  };

  const handleTabChange = (key: TabKey) => {
    initAudio();
    playMetallicTick(1400, 0.03);
    setActiveTab(key);
  };

  return (
    <div className="min-h-screen bg-black-void text-silver-bright font-sans selection:bg-crimson-dark selection:text-silver-specular flex flex-col">
      {/* Top Studio Command Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-silver-dim/15 bg-black-deep/95 backdrop-blur-xl px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Brand & Studio Title */}
          <div className="flex items-center gap-3">
            <BrandMonogram size="sm" showPulse={false} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm text-silver-specular tracking-wider">
                  DHARSHAN<span className="text-crimson-laser">.SYS</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-silver-dim/20 bg-black-surface text-silver-muted uppercase">
                  OBSIDIAN CONTENT STUDIO
                </span>
              </div>
              <div className="text-[11px] font-mono flex items-center gap-2 mt-0.5">
                {hasUnsavedChanges ? (
                  <span className="text-crimson-laser flex items-center gap-1 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson-laser animate-ping" />
                    UNSAVED EDITS PENDING
                  </span>
                ) : isCustomized ? (
                  <span className="text-silver-specular flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson-laser" />
                    LOCAL OVERRIDE ACTIVE
                  </span>
                ) : (
                  <span className="text-silver-dim flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-silver-dim" />
                    SYNCHRONIZED WITH VERIFIED DEFAULTS
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-muted hover:text-silver-bright hover:border-silver-dim/40 transition-colors"
              title="Reset all content to original prompt specifications"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">FACTORY DEFAULTS</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg border text-xs font-mono font-semibold transition-all shadow-[0_0_15px_rgba(220,20,60,0.3)] ${
                hasUnsavedChanges
                  ? 'bg-crimson-dark border-crimson-laser text-silver-specular hover:bg-crimson-vibrant'
                  : 'bg-black-surface border-silver-dim/30 text-silver-bright hover:border-silver-specular'
              }`}
            >
              <Save className="w-3.5 h-3.5 text-crimson-laser" />
              <span>SAVE ALL CHANGES</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-silver-specular transition-colors"
              title="Return to the public portfolio"
            >
              <ExternalLink className="w-3.5 h-3.5 text-crimson-laser" />
              <span className="hidden sm:inline">VIEW LIVE</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="p-2 rounded-lg border border-silver-dim/20 bg-black-surface text-silver-muted hover:text-crimson-laser transition-colors"
              title="Lock studio and exit"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Navigation Tabs Rail */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-silver-dim/15 scrollbar-none">
          {TABS.map(({ key, label, icon: Icon }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleTabChange(key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-crimson-dark/25 border border-crimson-laser text-silver-specular font-bold shadow-[0_0_15px_rgba(220,20,60,0.25)]'
                    : 'border border-transparent text-silver-muted hover:text-silver-bright hover:bg-black-surface/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-crimson-laser' : 'text-silver-dim'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panes */}
        <GlassPanel variant="obsidian" className="p-6 sm:p-8 border-silver-dim/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          {activeTab === 'identity' && (
            <IdentityTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'about' && (
            <AboutTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'philosophy' && (
            <PhilosophyTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'skills' && (
            <SkillsTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'archive' && (
            <ArchiveTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'ailab' && (
            <AILabTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'future' && (
            <FutureWorkTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'journey' && (
            <JourneyTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'contact' && (
            <ContactTab data={workingData} onChange={setWorkingData} />
          )}

          {activeTab === 'json' && (
            <RawJsonTab
              data={workingData}
              onChange={setWorkingData}
              onNotify={showToast}
            />
          )}
        </GlassPanel>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-crimson-laser bg-black-deep/95 shadow-[0_10px_30px_rgba(0,0,0,0.9)] text-xs font-mono text-silver-specular">
          <CheckCircle2 className="w-4 h-4 text-crimson-laser shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
