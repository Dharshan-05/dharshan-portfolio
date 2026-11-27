import React, { useState } from 'react';
import { FeaturedProjectItem } from '@/config/portfolio';
import { usePortfolio } from '@/context/PortfolioContext';
import { SOCIAL_LINKS } from '@/config/links';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { PaypalVisualizer } from './PaypalVisualizer';
import { FraudGuardVisualizer } from './FraudGuardVisualizer';
import { ToolingVisualizer } from './ToolingVisualizer';
import { CaseStudyModal } from './CaseStudyModal';
import { GithubIcon } from '@/components/icons/SocialIcons';
import { FileText, ArrowUpRight, FolderGit2, Archive } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

export const ProjectArchiveSection: React.FC = () => {
  const { featuredProjects, technicalArchive } = usePortfolio();
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedProjectItem | null>(null);

  const handleOpenCaseStudy = (project: FeaturedProjectItem) => {
    initAudio();
    playMetallicTick(1400, 0.04);
    setActiveCaseStudy(project);
  };

  return (
    <section
      id="projects"
      aria-label="Project Archive Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-crimson-dark/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="03"
        eyebrow="SELECTED ENGINEERING"
        title="THOUGHTS BECOME SYSTEMS."
        subtitle="A curated exhibition of full-stack engineering, machine learning pipelines, explainable AI, and data intelligence repositories from Dharshan-05."
      />

      {/* Section Part A: Featured Showcase (8 Curated Projects) */}
      <div className="space-y-16 mb-24">
        {featuredProjects.map((project, index) => {
          return (
            <div
              key={project.id}
              className="relative p-1 rounded-2xl bg-gradient-to-b from-silver-dim/20 via-silver-dim/5 to-transparent"
            >
              <GlassPanel variant="obsidian" className="p-8 sm:p-12 border-silver-dim/20 space-y-8">
                {/* Project Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-silver-dim/15 pb-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded border border-crimson-vibrant/40 bg-crimson-dark/25 text-crimson-laser font-mono text-[11px] font-bold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-silver-dim">
                        ARCHIVE DOSSIER 0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-4xl font-display font-bold text-silver-specular text-metallic">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base font-mono text-silver-subtle">
                      {project.headline}
                    </p>
                  </div>

                  {/* Actions: Case study button & Github link */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenCaseStudy(project)}
                      className="px-5 py-2.5 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs font-semibold tracking-wider hover:bg-crimson-vibrant hover:shadow-[0_0_20px_rgba(220,20,60,0.4)] transition-all flex items-center gap-2 select-none"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>EXPLORE CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-lg bg-black-surface border border-silver-dim/30 text-silver-bright font-mono text-xs tracking-wider hover:border-silver-specular transition-all flex items-center gap-2 select-none"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>VIEW SOURCE CODE</span>
                    </a>
                  </div>
                </div>

                {/* Short Overview & Tags */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-silver-bright text-base font-sans leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded bg-black-surface border border-silver-dim/15 text-[11px] font-mono text-silver-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-5 rounded-xl border border-silver-dim/15 bg-black-deep/60 space-y-3">
                    <span className="text-[11px] font-mono text-silver-dim uppercase tracking-wider block">
                      VERIFICATION & AUDIT STATUS
                    </span>
                    <div className="text-xs font-mono font-bold text-silver-bright">
                      {project.status}
                    </div>
                    <div className="text-[11px] font-sans text-silver-muted leading-relaxed">
                      Audited against actual repository source code and verified invariants.
                    </div>
                  </div>
                </div>

                {/* Dedicated Interactive Visualization for Core Featured Projects */}
                {project.id === 'paypilot-ai' && <PaypalVisualizer />}
                {project.id === 'agentpay' && <PaypalVisualizer />}
                {project.id === 'fraudguard-xai' && <FraudGuardVisualizer />}
                {project.id === 'trimonarch' && <ToolingVisualizer />}
                {project.id === 'dealflow360' && <ToolingVisualizer />}
              </GlassPanel>
            </div>
          );
        })}
      </div>

      {/* Section Part B: Secondary Technical Archive */}
      <div className="pt-16 border-t border-silver-dim/15 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono tracking-widest text-crimson-laser uppercase mb-1">
              ADDITIONAL REPOSITORIES
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-silver-specular text-metallic">
              TECHNICAL REPOSITORY ARCHIVE
            </h3>
            <p className="text-sm font-sans text-silver-subtle mt-1 max-w-2xl">
              Secondary engineering projects, data pipelines, and foundational repositories from the public GitHub account.
            </p>
          </div>

          <a
            href={SOCIAL_LINKS.githubRepositories}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-silver-dim/30 bg-black-surface text-xs font-mono text-silver-bright hover:border-crimson-vibrant hover:text-crimson-laser transition-all shrink-0"
          >
            <FolderGit2 className="w-4 h-4 text-crimson-laser" />
            <span>EXPLORE GITHUB DIRECTORY</span>
          </a>
        </div>

        {/* Secondary Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technicalArchive.map((repo) => (
            <GlassPanel
              key={repo.id}
              variant="interactive"
              className="p-6 border-silver-dim/20 flex flex-col justify-between h-full group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-silver-bright truncate">
                    {repo.name}
                  </span>
                  {repo.isArchived ? (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border border-crimson-laser/40 bg-crimson-dark/30 text-crimson-laser shrink-0">
                      <Archive className="w-3 h-3" />
                      ARCHIVED
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono font-semibold uppercase px-2 py-0.5 rounded border border-silver-dim/20 bg-black-deep text-silver-muted shrink-0">
                      PUBLIC REPO
                    </span>
                  )}
                </div>

                <p className="text-xs font-sans text-silver-subtle line-clamp-3 leading-relaxed mb-4">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-black-deep border border-silver-dim/10 text-[10px] font-mono text-silver-dim"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-silver-dim/10 flex items-center justify-between">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-silver-muted group-hover:text-crimson-laser transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>VIEW SOURCE CODE</span>
                  <ArrowUpRight className="w-3 h-3 text-silver-dim" />
                </a>
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>

      {/* Section Part C: Complete Public Repository CTA */}
      <div className="mt-16 p-8 rounded-2xl border border-silver-dim/20 bg-black-deep/80 text-center space-y-4 max-w-3xl mx-auto">
        <FolderGit2 className="w-8 h-8 text-crimson-laser mx-auto" />
        <h4 className="text-xl font-display font-bold text-silver-specular">
          LOOKING FOR ALL 24 PUBLIC REPOSITORIES?
        </h4>
        <p className="text-xs sm:text-sm font-mono text-silver-subtle max-w-xl mx-auto">
          Every repository is indexed in Dharshan S's public GitHub portfolio archive at `github.com/Dharshan-05`.
        </p>
        <a
          href={SOCIAL_LINKS.githubRepositories}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs font-semibold tracking-wider hover:bg-crimson-vibrant hover:shadow-[0_0_25px_rgba(220,20,60,0.5)] transition-all select-none"
        >
          <GithubIcon className="w-4 h-4" />
          <span>VIEW ALL 24 REPOSITORIES ON GITHUB</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
};
