import React, { useState, useEffect } from 'react';
import { ChapterNavigation } from '@/components/navigation/ChapterNavigation';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { CinematicIntro } from '@/sections/Intro/CinematicIntro';
import { HeroSection } from '@/sections/Home/HeroSection';
import { AboutSection } from '@/sections/About/AboutSection';
import { CapabilitiesSection } from '@/sections/Capabilities/CapabilitiesSection';
import { ProjectArchiveSection } from '@/sections/Projects/ProjectArchiveSection';
import { AILabSection } from '@/sections/AILab/AILabSection';
import { JourneySection } from '@/sections/Journey/JourneySection';
import { FutureWorkSection } from '@/sections/FutureWork/FutureWorkSection';
import { ContactSection } from '@/sections/Contact/ContactSection';
import { Footer } from '@/sections/Footer/Footer';
import { AdminPortal } from '@/admin/AdminPortal';
import { usePortfolioManager } from '@/context/PortfolioContext';
import { setAudioEnabled, initAudio } from '@/utils/audio';

export const App: React.FC = () => {
  const { isCustomized } = usePortfolioManager();
  const [introActive, setIntroActive] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  const checkIsAdmin = () => {
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();
    return (
      hash.includes('admin') ||
      hash.includes('editor') ||
      hash.includes('cms') ||
      search.includes('admin=true')
    );
  };

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(checkIsAdmin);

  useEffect(() => {
    // Check if intro has already been viewed in this session
    const hasSeenIntro = sessionStorage.getItem('dharshan_sys_intro_seen');
    if (hasSeenIntro) {
      setIntroActive(false);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminOpen(checkIsAdmin());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);

    // Global hotkey: Ctrl + Shift + E or Alt + A to toggle content studio
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) ||
        (e.altKey && (e.key === 'A' || e.key === 'a'))
      ) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleSound = () => {
    initAudio();
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    setAudioEnabled(nextState);
  };

  const handleReplayIntro = () => {
    setIntroActive(true);
  };

  if (isAdminOpen) {
    return <AdminPortal onClose={() => setIsAdminOpen(false)} />;
  }

  return (
    <div className="min-h-screen bg-black-void text-silver-bright font-sans selection:bg-crimson-dark selection:text-silver-specular relative">
      {/* Top progress line */}
      <ScrollProgress />

      {/* Cinematic Intro Boot Sequence */}
      {introActive && (
        <CinematicIntro
          onComplete={() => setIntroActive(false)}
          forcePlay={true}
        />
      )}

      {/* Main Persistent Navigation */}
      <ChapterNavigation
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={handleReplayIntro}
      />

      {/* Main Chapters of The Obsidian Archive */}
      <main className="relative z-10">
        {/* 01. INTRO / HOME */}
        <HeroSection />

        {/* 02. ABOUT & PHILOSOPHY */}
        <AboutSection />

        {/* 03. CAPABILITIES */}
        <CapabilitiesSection />

        {/* 04. PROJECT ARCHIVE */}
        <ProjectArchiveSection />

        {/* 05. AI LAB */}
        <AILabSection />

        {/* 06. THE JOURNEY */}
        <JourneySection />

        {/* 07. FUTURE WORK */}
        <FutureWorkSection />

        {/* 08. CONTACT */}
        <ContactSection />
      </main>

      {/* Universal Archive Footer */}
      <Footer />

      {/* Floating Indicator when local customizations are active */}
      {isCustomized && (
        <div className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-silver-dim/20 bg-black-deep/90 text-[10px] font-mono text-silver-muted backdrop-blur-md shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson-laser animate-pulse" />
          <span>CUSTOM OVERRIDES ACTIVE</span>
          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="text-silver-bright hover:text-crimson-laser underline ml-1 cursor-pointer"
          >
            STUDIO
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
