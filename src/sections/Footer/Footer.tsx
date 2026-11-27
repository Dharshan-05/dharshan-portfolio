import React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { BrandMonogram } from '@/components/branding/BrandMonogram';
import { ArrowUp, Shield, Lock } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

export const Footer: React.FC = () => {
  const { footer } = usePortfolio();

  const handleScrollToTop = () => {
    initAudio();
    playMetallicTick(1600, 0.05);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = () => {
    initAudio();
    playMetallicTick(1800, 0.05);
    window.location.hash = '#admin';
  };

  return (
    <footer className="w-full border-t border-silver-dim/15 bg-black-obsidian relative z-10 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-silver-dim/10">
          {/* Brand Monogram & Title */}
          <div className="flex items-center gap-4">
            <BrandMonogram size="md" />
            <div className="space-y-1">
              <div className="font-display font-bold text-lg sm:text-xl text-silver-specular tracking-wider flex items-center gap-2">
                <span>DHARSHAN<span className="text-crimson-vibrant">.SYS</span></span>
              </div>
              <div className="text-xs font-mono text-silver-muted tracking-widest flex items-center gap-2">
                <span className="text-crimson-laser font-bold">//</span>
                <span>THE OBSIDIAN ARCHIVE</span>
                <span className="text-silver-dim">•</span>
                <span>2026 EDITION</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Private Studio Button */}
            <button
              type="button"
              onClick={handleOpenAdmin}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-muted hover:text-silver-bright hover:border-crimson-vibrant/60 transition-all select-none"
              title="Open Private Content Studio (Hotkey: Ctrl + Shift + E)"
            >
              <Lock className="w-3.5 h-3.5 text-crimson-laser" />
              <span>CONTENT STUDIO</span>
            </button>

            {/* Return to Top Button */}
            <button
              type="button"
              onClick={handleScrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-silver-dim/20 bg-black-deep text-xs font-mono text-silver-subtle hover:text-silver-bright hover:border-silver-specular transition-all select-none"
              aria-label="Return to top of page"
            >
              <span>RETURN TO KERNEL</span>
              <ArrowUp className="w-3.5 h-3.5 text-crimson-laser" />
            </button>
          </div>
        </div>

        {/* Legal & Three-Colour Design Law Statement */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-silver-dim gap-4">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Shield className="w-3.5 h-3.5 text-crimson-laser shrink-0" />
            <span>{footer.lawNotice}</span>
          </div>

          <div className="text-center sm:text-right">
            <span>{footer.copyright}</span>
          </div>
        </div>

        {/* Micro System Status Banner */}
        <div className="text-center text-[10px] font-mono text-silver-dim/60 tracking-widest uppercase">
          {footer.systemStatus}
        </div>
      </div>
    </footer>
  );
};
