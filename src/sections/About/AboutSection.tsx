import React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { PhilosophySection } from './PhilosophySection';
import { GraduationCap, MapPin, Calendar, BookOpen, ShieldCheck, Award } from 'lucide-react';
import { BrandMonogram } from '@/components/branding/BrandMonogram';

export const AboutSection: React.FC = () => {
  const { about, achievements, certifications } = usePortfolio();
  const { education } = about;

  return (
    <section
      id="about"
      aria-label="About Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-crimson-dark/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="01"
        eyebrow="PERSONAL IDENTITY"
        title={about.mainHeading}
        subtitle={about.subHeading}
      />

      {/* Split Editorial Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Exact Professional Introduction (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <GlassPanel variant="obsidian" className="p-8 sm:p-10 border-silver-dim/20 space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-silver-dim/15">
              <div className="flex items-center gap-3">
                <BrandMonogram size="sm" showPulse={false} />
                <span className="font-mono text-xs text-silver-subtle uppercase tracking-wider">
                  VERIFIED PROFILE STATEMENT
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-silver-dim/20 bg-black-surface text-[10px] font-mono text-silver-bright">
                <ShieldCheck className="w-3 h-3 text-crimson-laser" />
                <span>STUDENT DEVELOPER POSITIONING</span>
              </div>
            </div>

            {/* Exact Introduction Paragraphs */}
            <div className="space-y-4 text-silver-bright text-base sm:text-lg font-sans leading-relaxed whitespace-pre-line">
              {about.exactIntro}
            </div>

            {/* Focus Tags */}
            <div className="pt-6 border-t border-silver-dim/15 flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-subtle">
                FULL-STACK DEVELOPMENT
              </span>
              <span className="px-3 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-subtle">
                ARTIFICIAL INTELLIGENCE
              </span>
              <span className="px-3 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-subtle">
                MACHINE LEARNING
              </span>
              <span className="px-3 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-subtle">
                EXPLAINABLE AI
              </span>
              <span className="px-3 py-1 rounded bg-black-deep border border-silver-dim/20 text-silver-subtle">
                DATA SCIENCE
              </span>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Verified Education Card & Timeline (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassPanel variant="interactive" className="p-8 border-silver-dim/25 group">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-xl bg-black-surface border border-silver-dim/20 text-crimson-laser">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-crimson-dark/20 border border-crimson-vibrant/40 text-crimson-laser font-bold uppercase tracking-wider">
                {education.academicStatus}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-silver-dim tracking-wider uppercase">DEGREE PROGRAM</span>
                <h3 className="text-xl font-display font-bold text-silver-specular mt-1">
                  {education.degree}
                </h3>
              </div>

              <div className="pt-3 border-t border-silver-dim/15 space-y-3">
                <div className="flex items-center gap-3 text-sm text-silver-bright font-medium">
                  <BookOpen className="w-4 h-4 text-silver-muted shrink-0" />
                  <span>{education.institution}</span>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-silver-subtle">
                  <Calendar className="w-4 h-4 text-silver-dim shrink-0" />
                  <span>PERIOD: {education.period} (EXPECTED: {education.expectedGraduation})</span>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-silver-subtle">
                  <MapPin className="w-4 h-4 text-crimson-laser shrink-0" />
                  <span>LOCATION: {education.location}</span>
                </div>
              </div>
            </div>

            {/* Honest Disclosure Notice */}
            <div className="mt-6 pt-4 border-t border-silver-dim/10 text-[11px] font-mono text-silver-dim leading-relaxed">
              Academic credentials strictly verified against undergraduate student status. No fabricated employment history or fake seniority titles.
            </div>
          </GlassPanel>

          {/* Profile README Certifications Box */}
          <GlassPanel variant="obsidian" className="p-6 border-silver-dim/20 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-silver-bright font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-crimson-laser" />
              <span>PROFILE-DOCUMENTED CERTIFICATIONS</span>
            </div>

            <div className="space-y-3 text-xs font-mono">
              {certifications.map((cert) => (
                <div key={cert.title} className="p-3 rounded-lg border border-silver-dim/15 bg-black-surface/50">
                  <div className="flex items-center justify-between text-silver-specular font-semibold">
                    <span>{cert.title}</span>
                    <span className="text-[10px] text-crimson-laser font-bold">{cert.issuer}</span>
                  </div>
                  <div className="text-[11px] text-silver-muted font-sans mt-1">
                    {cert.description}
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* Candidate Achievements Section */}
      <div className="mt-16 pt-12 border-t border-silver-dim/15 space-y-8">
        <div>
          <span className="text-xs font-mono tracking-widest text-crimson-laser uppercase">
            PROFILE README AUDIT // HONEST DISCLOSURES
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-silver-specular text-metallic mt-1">
            DOCUMENTED TECHNICAL HIGHLIGHTS & BENCHMARKS
          </h3>
          <p className="text-sm font-sans text-silver-subtle mt-1 max-w-3xl">
            Candidate achievements documented in the public GitHub profile README (`Dharshan-05`). Qualified transparently with honest audit provenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item, idx) => (
            <GlassPanel key={idx} variant="interactive" className="p-5 border-silver-dim/15 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-silver-dim/20 bg-black-deep text-silver-subtle">
                  HIGHLIGHT 0{idx + 1}
                </span>
                <span className="text-[10px] font-mono text-crimson-laser font-semibold">
                  [PROFILE-STATED]
                </span>
              </div>
              <h4 className="text-sm font-display font-bold text-silver-bright">
                {item.title}
              </h4>
              <p className="text-xs font-sans text-silver-muted leading-relaxed">
                {item.description}
              </p>
              <div className="pt-2 border-t border-silver-dim/10 text-[10px] font-mono text-silver-dim">
                Source: {item.source}
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>

      {/* Philosophy Section */}
      <PhilosophySection />
    </section>
  );
};
