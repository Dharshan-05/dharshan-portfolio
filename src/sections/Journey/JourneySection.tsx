import React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Calendar, GraduationCap, Code, Sparkles, ShieldCheck } from 'lucide-react';

const MILESTONE_ICONS = {
  ACADEMIC: GraduationCap,
  EXPLORATION: Code,
  WORKSHOP: Sparkles,
};

export const JourneySection: React.FC = () => {
  const { journey } = usePortfolio();

  return (
    <section
      id="journey"
      aria-label="Journey Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-crimson-dark/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="06"
        eyebrow="THE JOURNEY"
        title={journey.mainHeading}
        subtitle={journey.supportingText}
      />

      {/* Vertical Chronological Spine */}
      <div className="relative border-l border-silver-dim/20 ml-4 sm:ml-32 space-y-12">
        {journey.milestones.map((milestone, idx) => {
          const Icon = MILESTONE_ICONS[milestone.type as keyof typeof MILESTONE_ICONS] || Code;
          return (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              {/* Year Marker on Left for Desktop */}
              <div className="hidden sm:block absolute -left-32 top-1 w-24 text-right">
                <span className="font-mono text-base font-bold text-silver-specular group-hover:text-crimson-laser transition-colors">
                  {milestone.year}
                </span>
                <span className="block text-[10px] font-mono text-silver-dim uppercase">
                  {milestone.type}
                </span>
              </div>

              {/* Spine Node Orb */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-black-void border-2 border-silver-dim/60 group-hover:border-crimson-laser group-hover:scale-125 transition-all duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-crimson-vibrant mx-auto my-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Milestone Content Card */}
              <GlassPanel
                variant="interactive"
                className="p-6 sm:p-8 border-silver-dim/20 group-hover:border-silver-subtle/40 transition-all"
              >
                {/* Mobile Year Badge */}
                <div className="sm:hidden flex items-center justify-between mb-3 border-b border-silver-dim/15 pb-2">
                  <span className="text-sm font-mono font-bold text-crimson-laser">{milestone.year}</span>
                  <span className="text-[10px] font-mono text-silver-dim uppercase">{milestone.type}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg sm:text-xl font-display font-bold text-silver-specular text-metallic">
                    {milestone.title}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-silver-dim/15 bg-black-surface text-[10px] font-mono text-silver-muted shrink-0">
                    <Icon className="w-3 h-3 text-crimson-laser" />
                    <span>{milestone.organization}</span>
                  </div>
                </div>

                <p className="text-silver-subtle text-sm font-sans leading-relaxed">
                  {milestone.description}
                </p>

                {milestone.period && (
                  <div className="mt-4 pt-3 border-t border-silver-dim/10 flex items-center gap-2 text-xs font-mono text-silver-dim">
                    <Calendar className="w-3.5 h-3.5 text-silver-muted" />
                    <span>TIMEFRAME: {milestone.period}</span>
                  </div>
                )}
              </GlassPanel>
            </div>
          );
        })}
      </div>

      {/* Truth Verification Badge */}
      <div className="mt-16 p-4 rounded-xl border border-silver-dim/15 bg-black-deep/50 max-w-2xl mx-auto text-center flex items-center justify-center gap-3 text-xs font-mono text-silver-dim">
        <ShieldCheck className="w-4 h-4 text-crimson-laser" />
        <span>TIMELINE DOCUMENTS VERIFIED ACADEMIC AND ENGINEERING EXPLORATIONS ONLY.</span>
      </div>
    </section>
  );
};
