import React from 'react';
import { cn } from '@/utils/cn';

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'interactive' | 'crimson' | 'obsidian';
  className?: string;
  glowOnHover?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  variant = 'default',
  className,
  glowOnHover = false,
  ...props
}) => {
  const variantClasses = {
    default:
      'bg-black-deep/70 backdrop-blur-xl border border-silver-dim/15 text-silver-bright shadow-[0_10px_30px_rgba(0,0,0,0.85)]',
    interactive:
      'bg-black-deep/75 backdrop-blur-xl border border-silver-dim/20 text-silver-bright hover:border-silver-subtle/40 hover:bg-black-surface/90 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.85)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.95)]',
    crimson:
      'bg-crimson-dark/15 backdrop-blur-xl border border-crimson-vibrant/35 text-silver-bright shadow-[0_10px_30px_rgba(114,0,24,0.25)]',
    obsidian:
      'bg-black-obsidian/90 backdrop-blur-2xl border border-black-surface text-silver-bright shadow-[0_20px_50px_rgba(0,0,0,0.95)]',
  };

  return (
    <div
      className={cn(
        'relative rounded-xl p-6 overflow-hidden transition-all',
        variantClasses[variant],
        glowOnHover && 'hover:border-crimson-vibrant/40 hover:shadow-[0_0_30px_-5px_rgba(220,20,60,0.25)]',
        className
      )}
      {...props}
    >
      {/* Subtle fine hairline specular reflection at top edge */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-silver-bright/15 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};
