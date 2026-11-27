import React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { ContactForm } from './ContactForm';
import { GithubIcon, LinkedinIcon, HackerRankIcon } from '@/components/icons/SocialIcons';
import { Mail, FileDown, MapPin, Radio, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

export const ContactSection: React.FC = () => {
  const { contact } = usePortfolio();
  const { links } = contact;

  const handleLinkClick = () => {
    initAudio();
    playMetallicTick(1300, 0.03);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-crimson-dark/15 rounded-full blur-[200px] pointer-events-none" />

      {/* Section Header */}
      <SectionHeading
        chapterNumber="07"
        eyebrow="CONTACT"
        title={contact.mainHeadline}
        subtitle={contact.supportingCopy}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Direct Transmission Channels & Status (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassPanel variant="obsidian" className="p-8 border-silver-dim/20 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-silver-dim/15">
              <Radio className="w-4 h-4 text-crimson-laser animate-pulse" />
              <span className="text-xs font-mono text-silver-bright font-semibold uppercase tracking-wider">
                COMMUNICATION CHANNELS
              </span>
            </div>

            {/* Configured Verified Links */}
            <div className="space-y-3">
              {/* Email */}
              <a
                href={links.email.url}
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-silver-dim/20 bg-black-surface hover:border-silver-specular hover:bg-black-elevated transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-crimson-laser">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.email.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-bright font-semibold">
                      {links.email.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-silver-specular group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* GitHub */}
              <a
                href={links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-silver-dim/20 bg-black-surface hover:border-silver-specular hover:bg-black-elevated transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-silver-bright">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.github.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-bright font-semibold">
                      {links.github.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-silver-specular group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* LinkedIn */}
              <a
                href={links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-silver-dim/20 bg-black-surface hover:border-silver-specular hover:bg-black-elevated transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-silver-bright">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.linkedin.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-bright font-semibold">
                      {links.linkedin.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-silver-specular group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* HackerRank */}
              <a
                href={links.hackerrank.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-silver-dim/20 bg-black-surface hover:border-silver-specular hover:bg-black-elevated transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-crimson-laser">
                    <HackerRankIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.hackerrank.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-bright font-semibold">
                      {links.hackerrank.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-silver-specular group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* All Public Repositories Link */}
              <a
                href={links.allRepositories.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-silver-dim/20 bg-black-surface hover:border-silver-specular hover:bg-black-elevated transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-silver-bright">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.allRepositories.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-bright font-semibold">
                      {links.allRepositories.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-silver-specular group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Technical Resume Dossier */}
              <a
                href={links.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-between p-3.5 rounded-xl border border-crimson-vibrant/40 bg-crimson-dark/15 hover:bg-crimson-dark/30 hover:border-crimson-laser transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black-deep text-crimson-laser">
                    <FileDown className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-silver-dim uppercase">{links.resume.label}</div>
                    <div className="text-xs sm:text-sm font-mono text-silver-specular font-semibold">
                      {links.resume.display}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-crimson-laser group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            {/* Geographical & Status info */}
            <div className="pt-4 border-t border-silver-dim/15 space-y-2 text-xs font-mono text-silver-subtle">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-crimson-laser" />
                <span>BASE: {contact.location}</span>
              </div>
              <div className="text-silver-muted text-[11px] leading-relaxed">
                {contact.availability}
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Interactive Dispatch Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
