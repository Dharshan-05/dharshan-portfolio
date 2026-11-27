import React from 'react';
import { cn } from '@/utils/cn';

interface SystemStatusProps {
  currentChapter?: string;
  className?: string;
}

export const SystemStatus: React.FC<SystemStatusProps> = ({ currentChapter = '01 / HOME', className }) => {
  return (
    <div className={cn('inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-silver-dim/20 bg-black-deep/80 backdrop-blur-md text-[11px] font-mono select-none', className)}>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson-vibrant opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-crimson-laser" />
      </span>
      <span className="text-silver-subtle tracking-wider uppercase">SYS.ONLINE</span>
      <span className="text-silver-dim">|</span>
      <span className="text-silver-bright font-medium tracking-tight truncate max-w-[140px] sm:max-w-none">{currentChapter}</span>
    </div>
  );
};
