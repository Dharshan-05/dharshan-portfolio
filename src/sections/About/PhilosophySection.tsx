import React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Target, Wrench, Layers, Cpu } from 'lucide-react';

const PHILOSOPHY_ICONS = [Target, Wrench, Layers, Cpu];

export const PhilosophySection: React.FC = () => {
  const { philosophy } = usePortfolio();

  return (
    <div className="mt-20 pt-16 border-t border-silver-dim/15">
      <div className="mb-10">
        <div className="text-xs font-mono tracking-widest text-crimson-laser uppercase mb-2">
          ENGINEERING PRINCIPLES
        </div>
        <h3 className="text-2xl sm:text-4xl font-display font-bold text-silver-specular tracking-tight text-metallic">
          HOW I THINK ABOUT ENGINEERING.
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {philosophy.map((item, index) => {
          const Icon = PHILOSOPHY_ICONS[index % PHILOSOPHY_ICONS.length];
          return (
            <GlassPanel
              key={item.number}
              variant="interactive"
              className="group p-8 relative overflow-hidden"
            >
              {/* Massive background watermark number */}
              <span className="absolute -right-2 -bottom-4 text-7xl sm:text-8xl font-display font-black text-silver-dim/5 select-none pointer-events-none group-hover:text-crimson-dark/10 transition-colors">
                {item.number}
              </span>

              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="p-3 rounded-xl bg-black-surface border border-silver-dim/20 text-silver-bright group-hover:border-crimson-vibrant/40 group-hover:text-crimson-laser transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded border border-silver-dim/20 text-silver-subtle">
                  PILLAR {item.number}
                </span>
              </div>

              <div className="space-y-3 relative z-10">
                <h4 className="text-lg sm:text-xl font-display font-bold text-silver-bright group-hover:text-silver-specular transition-colors">
                  {item.title}
                </h4>
                <p className="text-silver-subtle text-sm font-sans font-medium leading-relaxed">
                  {item.summary}
                </p>
                <p className="text-silver-muted text-xs font-sans leading-relaxed pt-2 border-t border-silver-dim/10">
                  {item.detail}
                </p>
              </div>
            </GlassPanel>
          );
        })}
      </div>
    </div>
  );
};
