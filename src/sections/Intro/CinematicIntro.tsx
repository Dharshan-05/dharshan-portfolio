import React, { useState, useEffect, useRef } from 'react';
import { BrandMonogram } from '@/components/branding/BrandMonogram';
import { playMetallicTick, playCrimsonPulse } from '@/utils/audio';

interface CinematicIntroProps {
  onComplete: () => void;
  forcePlay?: boolean;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete, forcePlay = false }) => {
  const [phase, setPhase] = useState<number>(0);
  const [isSkipped, setIsSkipped] = useState<boolean>(false);
  const timerRef = useRef<number[]>([]);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasSeenIntro = sessionStorage.getItem('dharshan_sys_intro_seen');

    if ((hasSeenIntro && !forcePlay) || prefersReducedMotion) {
      onComplete();
      return;
    }

    // Sequence stages:
    // 0: Pure black (0-700ms)
    // 1: Tiny silver particle (700ms)
    // 2: Fine metallic fragments & Monogram contour (1600ms)
    // 3: Metallic surface illumination (2600ms)
    // 4: Crimson laser sweep across core (3600ms)
    // 5: Typography reveal (4400ms)
    // 6: Smooth fadeout to homepage (5600ms)

    const t1 = window.setTimeout(() => {
      setPhase(1);
      playMetallicTick(900, 0.04);
    }, 700);

    const t2 = window.setTimeout(() => {
      setPhase(2);
      playMetallicTick(1200, 0.05);
    }, 1600);

    const t3 = window.setTimeout(() => {
      setPhase(3);
      playMetallicTick(1500, 0.06);
    }, 2600);

    const t4 = window.setTimeout(() => {
      setPhase(4);
      playCrimsonPulse();
    }, 3600);

    const t5 = window.setTimeout(() => {
      setPhase(5);
    }, 4400);

    const t6 = window.setTimeout(() => {
      handleComplete();
    }, 5600);

    timerRef.current = [t1, t2, t3, t4, t5, t6];

    return () => {
      timerRef.current.forEach((t) => clearTimeout(t));
    };
  }, [forcePlay]);

  const handleComplete = () => {
    sessionStorage.setItem('dharshan_sys_intro_seen', 'true');
    setIsSkipped(true);
    setTimeout(() => {
      onComplete();
    }, 400);
  };

  const handleSkip = () => {
    timerRef.current.forEach((t) => clearTimeout(t));
    handleComplete();
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-black-void flex flex-col items-center justify-center select-none transition-opacity duration-500 ${
        isSkipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Boot sequence introduction"
    >
      {/* Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-8 right-8 z-50 px-3.5 py-1.5 rounded-full border border-silver-dim/20 bg-black-deep/80 text-silver-muted text-xs font-mono tracking-widest hover:text-silver-bright hover:border-silver-subtle transition-all"
      >
        SKIP SEQUENCE [ESC]
      </button>

      {/* Center Stage */}
      <div className="relative flex flex-col items-center justify-center p-6 text-center max-w-xl">
        {/* Phase 1: Tiny silver particle */}
        <div
          className={`w-2 h-2 rounded-full bg-silver-specular transition-all duration-700 ${
            phase >= 1 && phase < 2
              ? 'scale-100 opacity-100 shadow-[0_0_15px_#F0F0F0]'
              : 'scale-0 opacity-0'
          }`}
        />

        {/* Phase 2, 3, 4: Geometric Monogram formation */}
        <div
          className={`transition-all duration-1000 transform ${
            phase >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          <BrandMonogram size="xl" showPulse={phase >= 4} />
        </div>

        {/* Phase 4: Crimson light sweep ray */}
        {phase === 4 && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            <div className="w-[300px] h-[2px] bg-gradient-to-r from-transparent via-crimson-vibrant to-transparent animate-pulse filter blur-[1px]" />
          </div>
        )}

        {/* Phase 5: Typography reveal */}
        <div
          className={`mt-8 space-y-2 transition-all duration-700 ${
            phase >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-xs font-mono tracking-[0.3em] text-silver-dim uppercase">
            SYS.BOOT // KERNEL 2026
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-silver-specular tracking-wider text-metallic">
            DHARSHAN S
          </h1>
          <p className="text-xs sm:text-sm font-mono text-silver-subtle tracking-widest">
            BUILDING INTELLIGENT DIGITAL SYSTEMS.
          </p>
        </div>

        {/* Micro Telemetry Bar */}
        <div className="absolute -bottom-16 flex items-center gap-2 text-[10px] font-mono text-silver-dim">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson-vibrant animate-ping" />
          <span>INITIALIZING THE OBSIDIAN ARCHIVE...</span>
        </div>
      </div>
    </div>
  );
};
