import React from 'react';
import { HeroSculpture } from '@/scenes/HeroSculpture';
import { usePortfolio } from '@/context/PortfolioContext';
import { SOCIAL_LINKS } from '@/config/links';
import { GithubIcon } from '@/components/icons/SocialIcons';
import { ArrowDown, Code, Sparkles, Terminal } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

export const HeroSection: React.FC = () => {
  const { brand } = usePortfolio();

  const handleScrollTo = (targetId: string) => {
    initAudio();
    playMetallicTick(1200, 0.05);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-obsidian-grid"
    >
      {/* Background radial gradient spotlight */}
      <div className="absolute inset-0 bg-obsidian-radial pointer-events-none opacity-80" />

      {/* Hero Content Grid: Editorial Left / Sculptural 3D Right */}
      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 py-8">
        
        {/* Left Column: Typographic Stage (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-left">
          
          {/* Eyebrow Label & Telemetry Badge */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-silver-dim/20 bg-black-deep/60 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-crimson-vibrant animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-silver-subtle uppercase">
                STUDENT DEVELOPER • AI & DATA SCIENCE
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-crimson-laser/30 bg-crimson-dark/20 text-xs font-mono text-silver-bright">
              <span className="text-crimson-laser font-bold">DHARSHAN.SYS</span>
              <span className="text-silver-dim">/</span>
              <span className="text-silver-subtle text-[11px] tracking-wider uppercase">THE OBSIDIAN ARCHIVE</span>
            </div>
          </div>

          {/* Master Name Headline */}
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold text-silver-specular tracking-tight text-metallic leading-[0.95]">
              {brand.ownerName.toUpperCase()}
            </h1>
            <p className="text-lg sm:text-2xl font-mono font-semibold text-silver-bright tracking-tight flex items-center gap-3">
              <span className="text-crimson-vibrant font-black">//</span>
              <span>{brand.primaryTagline}</span>
            </p>
          </div>

          {/* Three Core Disciplines Badges */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-deep/70 text-xs font-mono text-silver-bright">
              <Code className="w-3.5 h-3.5 text-crimson-laser" />
              <span>FULL-STACK DEVELOPMENT</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-deep/70 text-xs font-mono text-silver-bright">
              <Sparkles className="w-3.5 h-3.5 text-silver-pure" />
              <span>AI / MACHINE LEARNING</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-deep/70 text-xs font-mono text-silver-bright">
              <Terminal className="w-3.5 h-3.5 text-silver-pure" />
              <span>DATA SCIENCE</span>
            </div>
          </div>

          {/* Preferred Brand Statement & Short Hero Description */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-crimson-laser font-bold tracking-[0.2em] uppercase">
              {brand.preferredStatement}
            </div>
            <p className="text-silver-subtle text-base sm:text-lg font-sans max-w-xl leading-relaxed">
              {brand.heroDescription}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => handleScrollTo('projects')}
              className="px-6 py-3.5 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs sm:text-sm font-semibold tracking-wider hover:bg-crimson-vibrant hover:shadow-[0_0_25px_rgba(220,20,60,0.5)] transition-all duration-300 flex items-center gap-2 select-none"
            >
              <span>EXPLORE PROJECTS</span>
              <span className="text-silver-bright font-black">→</span>
            </button>

            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-lg bg-black-deep/80 border border-silver-dim/30 text-silver-bright font-mono text-xs sm:text-sm tracking-wider hover:border-silver-specular hover:bg-black-surface transition-all duration-300 flex items-center gap-2 select-none"
            >
              <GithubIcon className="w-4 h-4" />
              <span>VIEW GITHUB</span>
            </a>

            <button
              type="button"
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-3.5 rounded-lg bg-transparent border border-silver-dim/20 text-silver-subtle font-mono text-xs sm:text-sm tracking-wider hover:text-crimson-laser hover:border-crimson-vibrant/40 transition-all duration-300 select-none"
            >
              CONTACT ME
            </button>
          </div>
        </div>

        {/* Right Column: Signature 3D D Liquid-Metal Sculpture (5 cols) */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <HeroSculpture />
        </div>
      </div>

      {/* Bottom Architectural Bar & Scroll Cue */}
      <div className="w-full max-w-7xl mx-auto pt-6 border-t border-silver-dim/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-silver-dim gap-4 relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-crimson-laser font-bold">[ARCHIVE 01]</span>
          <span>COIMBATORE, TAMIL NADU, INDIA</span>
        </div>

        <button
          type="button"
          onClick={() => handleScrollTo('about')}
          className="flex items-center gap-2 hover:text-silver-bright transition-colors group cursor-pointer"
          aria-label="Scroll to chapter 02"
        >
          <span className="tracking-widest uppercase">DISCOVER ARCHIVE</span>
          <ArrowDown className="w-3.5 h-3.5 text-crimson-vibrant group-hover:translate-y-1 transition-transform" />
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <span>GITHUB: Dharshan-05</span>
          <span>•</span>
          <span>B.SC AI & DATA SCIENCE (2024–2027)</span>
        </div>
      </div>
    </section>
  );
};
