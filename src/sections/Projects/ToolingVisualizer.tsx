import React, { useState } from 'react';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Terminal, Shield } from 'lucide-react';
import { playMetallicTick } from '@/utils/audio';

const TOOLCHAIN_STEPS = [
  { id: 't1', title: 'IDE / Editor', detail: 'VS Code with strict TypeScript linting and AST inspections.' },
  { id: 't2', title: 'AI Assistant', detail: 'Spec-driven context prompt generation and reasoning loops.' },
  { id: 't3', title: 'MCP Servers', detail: 'Protocol-based access to filesystem, terminal, and database.' },
  { id: 't4', title: 'Playwright Harness', detail: 'Headless Chromium verification of DOM states and network idle.' },
  { id: 't5', title: 'Quality Gates', detail: 'Zero regression release approval: typecheck, lint, build pass.' },
];

export const ToolingVisualizer: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  return (
    <GlassPanel variant="obsidian" className="p-6 sm:p-8 border-silver-dim/20 my-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-silver-dim/15 pb-4">
        <div>
          <span className="text-[11px] font-mono text-crimson-laser uppercase tracking-wider">
            AUTOMATED SPECIFICATION-DRIVEN WORKFLOW
          </span>
          <h4 className="text-lg font-display font-bold text-silver-specular mt-0.5">
            Model Context Protocol & Verification Gates
          </h4>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-subtle">
          <Terminal className="w-3.5 h-3.5 text-silver-bright" />
          <span>STANDARDIZED PROTOCOL</span>
        </div>
      </div>

      {/* Toolchain Step Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {TOOLCHAIN_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                playMetallicTick(1200 + idx * 80, 0.03);
                setActiveStep(idx);
              }}
              className={`p-4 rounded-xl border text-left transition-all ${
                isActive
                  ? 'border-crimson-vibrant/60 bg-crimson-dark/25 shadow-[0_0_20px_rgba(220,20,60,0.25)]'
                  : 'border-silver-dim/15 bg-black-deep/60 hover:border-silver-dim/35'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-crimson-laser' : 'text-silver-dim'}`}>
                  0{idx + 1}
                </span>
                {isActive && <div className="w-2 h-2 rounded-full bg-crimson-laser animate-ping" />}
              </div>
              <div className="text-xs font-display font-bold text-silver-bright mb-1">
                {step.title}
              </div>
              <p className="text-[11px] font-sans text-silver-subtle line-clamp-2">
                {step.detail}
              </p>
            </button>
          );
        })}
      </div>

      {/* Highlighted Toolchain State */}
      <div className="p-4 rounded-xl border border-silver-dim/20 bg-black-surface/70 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <Shield className="w-4 h-4 text-crimson-laser" />
          <span className="text-silver-bright">
            ACTIVE GATE: <span className="text-silver-specular font-bold">{TOOLCHAIN_STEPS[activeStep].title}</span>
          </span>
        </div>
        <span className="text-silver-dim hidden sm:inline-block">SANDBOXED PERMISSIONS ENFORCED</span>
      </div>
    </GlassPanel>
  );
};
