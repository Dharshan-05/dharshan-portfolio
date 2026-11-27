import React, { useState } from 'react';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Activity, AlertCircle } from 'lucide-react';
import { playMetallicTick } from '@/utils/audio';

const SHAP_FEATURES = [
  { name: 'amount_zscore', label: 'Amount Deviation (Z-Score)', importance: 0.38, impact: 'POS' },
  { name: 'velocity_1h', label: '1-Hour Transaction Velocity', importance: 0.26, impact: 'POS' },
  { name: 'velocity_24h', label: '24-Hour Velocity Burst', importance: 0.14, impact: 'POS' },
  { name: 'device_familiarity', label: 'Device Familiarity Score', importance: -0.11, impact: 'NEG' },
  { name: 'time_anomaly', label: 'Unusual Hour Offset', importance: 0.05, impact: 'POS' },
  { name: 'geo_distance', label: 'Geographic Displacement', importance: 0.04, impact: 'POS' },
];

export const FraudGuardVisualizer: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<string>(SHAP_FEATURES[0].name);

  return (
    <GlassPanel variant="obsidian" className="p-6 sm:p-8 border-silver-dim/20 my-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-silver-dim/15 pb-4">
        <div>
          <span className="text-[11px] font-mono text-crimson-laser uppercase tracking-wider">
            EXPLAINABLE AI PIPELINE & FEATURE ATTRIBUTION
          </span>
          <h4 className="text-lg font-display font-bold text-silver-specular mt-0.5">
            XGBoost + SHAP TreeExplainer Local Attribution
          </h4>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-subtle">
          <Activity className="w-3.5 h-3.5 text-crimson-laser" />
          <span>788 HELD-OUT TEST EVALUATION</span>
        </div>
      </div>

      {/* Model Pipeline Flow Bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silver-dim pb-2 overflow-x-auto">
        <span className="px-2.5 py-1 rounded bg-black-surface border border-silver-dim/20 text-silver-bright">
          1. INPUT DATA
        </span>
        <span className="text-silver-dim">→</span>
        <span className="px-2.5 py-1 rounded bg-black-surface border border-silver-dim/20 text-silver-bright">
          2. ROBUST SCALING
        </span>
        <span className="text-silver-dim">→</span>
        <span className="px-2.5 py-1 rounded bg-black-surface border border-silver-dim/20 text-silver-bright">
          3. XGBOOST ENSEMBLE
        </span>
        <span className="text-silver-dim">→</span>
        <span className="px-2.5 py-1 rounded bg-crimson-dark/30 border border-crimson-laser/50 text-crimson-laser font-bold">
          4. PREDICTION MARGIN
        </span>
        <span className="text-silver-dim">→</span>
        <span className="px-2.5 py-1 rounded bg-black-surface border border-silver-dim/20 text-silver-bright">
          5. SHAP ATTRIBUTION
        </span>
      </div>

      {/* Interactive SHAP Feature Importance Bars */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between text-xs font-mono text-silver-muted">
          <span>TOP DRIVING FEATURES (|SHAP ATTRIBUTION|)</span>
          <span>IMPACT ON ANOMALY MARGIN</span>
        </div>

        {SHAP_FEATURES.map((feat) => {
          const isSelected = selectedFeature === feat.name;
          const absVal = Math.abs(feat.importance);
          const widthPercent = Math.min(100, Math.round(absVal * 200));

          return (
            <div
              key={feat.name}
              onClick={() => {
                playMetallicTick(1300, 0.03);
                setSelectedFeature(feat.name);
              }}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                isSelected
                  ? 'border-silver-bright/40 bg-black-surface/90 shadow-[0_0_15px_rgba(240,240,240,0.08)]'
                  : 'border-silver-dim/15 bg-black-deep/60 hover:border-silver-dim/30'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="text-silver-bright font-semibold">{feat.label}</span>
                <span className={feat.impact === 'POS' ? 'text-crimson-laser font-bold' : 'text-silver-pure'}>
                  {feat.impact === 'POS' ? `+${feat.importance.toFixed(2)} (Elevates Risk)` : `${feat.importance.toFixed(2)} (Reduces Risk)`}
                </span>
              </div>
              <div className="w-full h-2 bg-black-obsidian rounded-full overflow-hidden border border-silver-dim/10">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    feat.impact === 'POS' ? 'bg-crimson-vibrant' : 'bg-silver-metal'
                  }`}
                  style={{ width: `${widthPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest Provenance Notice */}
      <div className="p-4 rounded-lg border border-silver-dim/15 bg-black-surface/50 flex items-start gap-3 text-xs font-mono text-silver-subtle">
        <AlertCircle className="w-4 h-4 text-crimson-laser shrink-0 mt-0.5" />
        <div>
          <span className="text-silver-bright font-semibold">HONEST DATA PROVENANCE: </span>
          Evaluated strictly on synthetic simulation data. Predictions return uncalibrated margins (<code className="text-silver-specular font-mono">is_calibrated: false</code>) with zero fabricated production claims.
        </div>
      </div>
    </GlassPanel>
  );
};
