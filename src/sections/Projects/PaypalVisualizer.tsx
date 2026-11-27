import React, { useState } from 'react';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { CheckCircle2, Lock } from 'lucide-react';
import { playMetallicTick } from '@/utils/audio';

const FLOW_STEPS = [
  { step: '01', title: 'AI Proposes', desc: 'Natural language Copilot suggests item selection based on query.' },
  { step: '02', title: 'Server Validates', desc: 'Authoritative backend checks inventory, token signatures, and rate limit.' },
  { step: '03', title: 'Policy Authorizes', desc: 'Invariant checks prevent prompt injection & price manipulation.' },
  { step: '04', title: 'Human Confirms', desc: 'Explicit user dialog approval required before any gateway call.' },
  { step: '05', title: 'PayPal Sandbox', desc: 'Server executes transaction with idempotent PayPal-Request-Id.' },
  { step: '06', title: 'Webhook Verification', desc: 'Cryptographic signature verified and order state finalized.' },
];

export const PaypalVisualizer: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <GlassPanel variant="obsidian" className="p-6 sm:p-8 border-silver-dim/20 my-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-silver-dim/15 pb-4">
        <div>
          <span className="text-[11px] font-mono text-crimson-laser uppercase tracking-wider">
            AUTHORITY INVARIANT ARCHITECTURE
          </span>
          <h4 className="text-lg font-display font-bold text-silver-specular mt-0.5">
            Decoupled Autonomous Commerce Flow
          </h4>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-subtle">
          <Lock className="w-3.5 h-3.5 text-crimson-laser" />
          <span>ZERO CLIENT FINANCIAL AUTHORITY</span>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {FLOW_STEPS.map((item, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => {
                playMetallicTick(1100 + idx * 100, 0.03);
                setActiveStep(idx);
              }}
              className={`p-3 rounded-lg border text-left transition-all ${
                isActive
                  ? 'border-crimson-vibrant/60 bg-crimson-dark/25 shadow-[0_0_15px_rgba(220,20,60,0.2)]'
                  : 'border-silver-dim/15 bg-black-deep/60 hover:border-silver-dim/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-crimson-laser' : 'text-silver-dim'}`}>
                  {item.step}
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-crimson-laser" />}
              </div>
              <div className="text-xs font-display font-semibold text-silver-bright truncate">
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Breakdown */}
      <div className="p-5 rounded-xl border border-silver-dim/20 bg-black-surface/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-crimson-laser font-bold">
              STAGE {FLOW_STEPS[activeStep].step} //
            </span>
            <span className="text-sm font-display font-bold text-silver-specular">
              {FLOW_STEPS[activeStep].title}
            </span>
          </div>
          <p className="text-xs text-silver-subtle font-sans max-w-xl">
            {FLOW_STEPS[activeStep].desc}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-deep text-xs font-mono text-silver-muted shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-crimson-laser" />
          <span>INVARIANT ENFORCED</span>
        </div>
      </div>
    </GlassPanel>
  );
};
