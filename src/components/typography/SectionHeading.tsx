import React from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  chapterNumber: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapterNumber,
  eyebrow,
  title,
  subtitle,
  className,
  align = 'left',
}) => {
  return (
    <div
      className={cn(
        'relative mb-12 sm:mb-16',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-4xl',
        className
      )}
    >
      {/* Chapter Marker & Eyebrow */}
      <div
        className={cn(
          'inline-flex items-center gap-3 text-xs font-mono font-medium tracking-widest uppercase mb-4 select-none',
          align === 'center' ? 'justify-center' : 'justify-start'
        )}
      >
        <span className="px-2 py-0.5 rounded border border-crimson-vibrant/40 bg-crimson-dark/20 text-crimson-laser font-bold">
          {chapterNumber}
        </span>
        <span className="text-silver-muted tracking-[0.2em]">{eyebrow}</span>
        <span className="w-8 h-[1px] bg-silver-dim/30 hidden sm:inline-block" />
      </div>

      {/* Main Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-silver-specular tracking-tight leading-[1.08] mb-4 text-metallic">
        {title}
      </h2>

      {/* Subtitle / Supporting copy */}
      {subtitle && (
        <p className="text-silver-subtle text-base sm:text-lg font-sans font-normal leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}

      {/* Structural bottom accent line */}
      <div
        className={cn(
          'mt-6 h-[1px] bg-gradient-to-r from-silver-bright/20 via-crimson-vibrant/40 to-transparent max-w-xs',
          align === 'center' && 'mx-auto'
        )}
      />
    </div>
  );
};
