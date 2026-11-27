import React, { useState, useEffect } from 'react';
import { BrandMonogram } from '@/components/branding/BrandMonogram';
import { SystemStatus } from '@/components/branding/SystemStatus';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { playMetallicTick, playCrimsonPulse, initAudio } from '@/utils/audio';

export const CHAPTERS = [
  { id: 'hero', number: '01', label: 'HOME', href: '#hero' },
  { id: 'about', number: '02', label: 'ABOUT', href: '#about' },
  { id: 'capabilities', number: '03', label: 'CAPABILITIES', href: '#capabilities' },
  { id: 'projects', number: '04', label: 'PROJECTS', href: '#projects' },
  { id: 'ai-lab', number: '05', label: 'AI LAB', href: '#ai-lab' },
  { id: 'journey', number: '06', label: 'JOURNEY', href: '#journey' },
  { id: 'future-work', number: '07', label: 'FUTURE WORK', href: '#future-work' },
  { id: 'contact', number: '08', label: 'CONTACT', href: '#contact' },
] as const;

interface ChapterNavigationProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayIntro?: () => void;
}

export const ChapterNavigation: React.FC<ChapterNavigationProps> = ({
  soundEnabled,
  onToggleSound,
  onReplayIntro,
}) => {
  const [activeChapter, setActiveChapter] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to detect currently visible chapter
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveChapter(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1,
    });

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    initAudio();
    playMetallicTick(1400, 0.05);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveChapter(targetId);
      setMobileMenuOpen(false);
    }
  };

  const currentChapterObj = CHAPTERS.find((c) => c.id === activeChapter) || CHAPTERS[0];

  return (
    <>
      {/* Persistent Top Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black-obsidian/90 backdrop-blur-xl border-b border-silver-dim/15 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.85)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Identity / Home trigger */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick('#hero', e)}
            className="flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-vibrant rounded-lg p-1"
            aria-label="DHARSHAN.SYS Home"
          >
            <BrandMonogram size="sm" showPulse={false} />
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm sm:text-base tracking-wider text-silver-bright group-hover:text-silver-specular transition-colors">
                  DHARSHAN<span className="text-crimson-vibrant">.SYS</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-silver-dim/30 bg-black-surface/90 text-[9px] font-mono font-medium text-silver-subtle tracking-widest uppercase">
                  THE OBSIDIAN ARCHIVE
                </span>
              </div>
              <span className="text-[10px] font-mono text-silver-dim tracking-wider hidden md:block">
                Dharshan S // AI & Full-Stack Developer
              </span>
            </div>
          </a>

          {/* System Status telemetry badge */}
          <div className="hidden lg:flex items-center">
            <SystemStatus currentChapter={`${currentChapterObj.number} / ${currentChapterObj.label}`} />
          </div>

          {/* Utility actions: Sound toggle, replay intro, mobile hamburger */}
          <div className="flex items-center gap-3">
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => {
                  playCrimsonPulse();
                  onReplayIntro();
                }}
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded border border-silver-dim/20 bg-black-surface/60 text-silver-subtle hover:text-silver-bright hover:border-silver-muted transition-colors"
                title="Replay boot intro sequence"
              >
                REPLAY INTRO
              </button>
            )}

            <button
              type="button"
              onClick={onToggleSound}
              className={`p-2 rounded-lg border transition-all duration-200 ${
                soundEnabled
                  ? 'border-crimson-vibrant/50 bg-crimson-dark/20 text-crimson-laser shadow-[0_0_15px_rgba(220,20,60,0.3)]'
                  : 'border-silver-dim/20 bg-black-surface/60 text-silver-muted hover:text-silver-bright'
              }`}
              aria-label={soundEnabled ? 'Mute audio synthesizer' : 'Enable audio synthesizer'}
              title={soundEnabled ? 'Mute synthetic metallic feedback' : 'Enable synthetic metallic feedback'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Mobile menu toggle button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-silver-dim/20 bg-black-surface/60 text-silver-bright hover:border-silver-subtle md:hidden focus:outline-none"
              aria-label="Toggle navigation drawer"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-crimson-vibrant" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Chapter Rail for Desktop (Bottom Centered or Right Edge) */}
      <nav
        aria-label="Chapter Navigation"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-1 p-1.5 rounded-full bg-black-deep/85 backdrop-blur-2xl border border-silver-dim/20 shadow-[0_15px_35px_rgba(0,0,0,0.95)]"
      >
        {CHAPTERS.map(({ id, number, label, href }) => {
          const isActive = activeChapter === id;
          return (
            <a
              key={id}
              href={href}
              onClick={(e) => handleNavClick(href, e)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                isActive
                  ? 'bg-black-surface text-silver-specular border border-silver-dim/40 shadow-[0_0_15px_rgba(240,240,240,0.12)]'
                  : 'text-silver-muted hover:text-silver-bright hover:bg-black-surface/50'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`text-[10px] ${isActive ? 'text-crimson-laser font-bold' : 'text-silver-dim'}`}>
                {number}
              </span>
              <span>{label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-vibrant shadow-[0_0_8px_#ED244D]" />
              )}
            </a>
          );
        })}
      </nav>

      {/* Mobile Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-50 md:hidden bg-black-void/95 backdrop-blur-2xl flex flex-col justify-between p-6 animate-in fade-in duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-silver-dim/20 pb-4">
            <div className="flex items-center gap-3">
              <BrandMonogram size="sm" showPulse={false} />
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-wider text-silver-bright">
                  DHARSHAN<span className="text-crimson-vibrant">.SYS</span>
                </span>
                <span className="text-[10px] font-mono text-silver-muted tracking-widest uppercase">
                  THE OBSIDIAN ARCHIVE
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg border border-silver-dim/20 text-silver-muted hover:text-crimson-laser focus:outline-none"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Chapter Links */}
          <nav className="flex flex-col gap-2 my-auto">
            {CHAPTERS.map(({ id, number, label, href }) => {
              const isActive = activeChapter === id;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={(e) => handleNavClick(href, e)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-mono tracking-wider transition-colors ${
                    isActive
                      ? 'border-crimson-vibrant/60 bg-crimson-dark/20 text-silver-specular font-semibold'
                      : 'border-transparent text-silver-subtle hover:bg-black-surface/60 hover:text-silver-bright'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-crimson-laser font-bold">{number}</span>
                    <span>{label}</span>
                  </div>
                  {isActive && <span className="w-2 h-2 rounded-full bg-crimson-laser animate-pulse" />}
                </a>
              );
            })}
          </nav>

          {/* Bottom Telemetry & Replay button */}
          <div className="border-t border-silver-dim/20 pt-4 flex items-center justify-between">
            <SystemStatus currentChapter={`${currentChapterObj.number} / ${currentChapterObj.label}`} />
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayIntro();
                }}
                className="text-xs font-mono text-silver-muted hover:text-crimson-laser underline underline-offset-4"
              >
                REPLAY INTRO
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
