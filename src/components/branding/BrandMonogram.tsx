import React from 'react';
import { cn } from '@/utils/cn';

interface BrandMonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showPulse?: boolean;
}

export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  className,
  size = 'md',
  showPulse = true,
}) => {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center select-none group', sizeMap[size], className)}>
      {/* Outer ambient crimson glow */}
      {showPulse && (
        <div className="absolute inset-0 rounded-lg bg-crimson-vibrant/20 blur-md group-hover:bg-crimson-laser/40 transition-all duration-700 animate-pulse" />
      )}

      {/* Signature SVG D Monogram */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
      >
        {/* Monogram Backing Shield */}
        <rect
          x="4"
          y="4"
          width="92"
          height="92"
          rx="18"
          fill="#050505"
          stroke="#191919"
          strokeWidth="3"
        />

        {/* Silver Geometric D Spine and Curve */}
        <path
          d="M28 24 H52 C72 24 82 36 82 50 C82 64 72 76 52 76 H28 V24 Z"
          stroke="#E5E5E5"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-500 group-hover:stroke-silver-specular"
        />

        {/* Inner D Negative Cutout */}
        <path
          d="M38 36 H50 C62 36 68 42 68 50 C68 58 62 64 50 64 H38 V36 Z"
          stroke="#737373"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Signature Crimson Quantum Core Signal */}
        <circle
          cx="52"
          cy="50"
          r="6"
          fill="#DC143C"
          className="transition-transform duration-300 group-hover:scale-125"
        />
        <circle
          cx="52"
          cy="50"
          r="2.5"
          fill="#F0F0F0"
        />
      </svg>
    </div>
  );
};
