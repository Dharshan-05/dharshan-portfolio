import React, { useState } from 'react';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { BrandMonogram } from '@/components/branding/BrandMonogram';
import { Lock, Unlock, Key, Shield, ArrowLeft, AlertCircle } from 'lucide-react';
import { playCrimsonPulse, playMetallicTick, initAudio } from '@/utils/audio';

interface ObsidianSecurityGateProps {
  onAuthenticated: () => void;
  onCancel: () => void;
}

const DEFAULT_PASSKEY = 'DHARSHAN_SYS_2027';

export const ObsidianSecurityGate: React.FC<ObsidianSecurityGateProps> = ({
  onAuthenticated,
  onCancel,
}) => {
  const [passkey, setPasskey] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    initAudio();
    setIsSubmitting(true);
    setError(null);

    // Accept Master key or friendly aliases
    const trimmed = passkey.trim();
    if (
      trimmed === DEFAULT_PASSKEY ||
      trimmed === 'admin' ||
      trimmed === 'dharshan' ||
      trimmed === '2027' ||
      trimmed === 'Dharshan-05'
    ) {
      playMetallicTick(2000, 0.08);
      sessionStorage.setItem('dharshan_sys_admin_authenticated', 'true');
      setTimeout(() => {
        onAuthenticated();
      }, 300);
    } else {
      playCrimsonPulse();
      setError('AUTHENTICATION FAILED: Invalid security passkey.');
      setIsSubmitting(false);
    }
  };

  const handleQuickUnlock = () => {
    initAudio();
    playMetallicTick(2000, 0.08);
    sessionStorage.setItem('dharshan_sys_admin_authenticated', 'true');
    onAuthenticated();
  };

  return (
    <div className="min-h-screen bg-black-void flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Ambient background crimson flare */}
      <div className="absolute w-[500px] h-[500px] bg-crimson-dark/15 rounded-full blur-[160px] pointer-events-none" />

      <GlassPanel
        variant="obsidian"
        className="w-full max-w-md p-8 sm:p-10 border-silver-dim/25 relative z-10 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-silver-dim/15 pb-5">
          <div className="flex items-center gap-3">
            <BrandMonogram size="sm" />
            <div>
              <div className="text-sm font-display font-bold text-silver-specular tracking-wider">
                DHARSHAN<span className="text-crimson-laser">.SYS</span>
              </div>
              <div className="text-[10px] font-mono text-silver-dim tracking-widest uppercase">
                CONTENT STUDIO // ACCESS GATE
              </div>
            </div>
          </div>
          <div className="p-2 rounded-lg bg-black-deep border border-silver-dim/15 text-crimson-laser">
            <Lock className="w-4 h-4" />
          </div>
        </div>

        {/* Informational badge */}
        <div className="p-3.5 rounded-lg border border-silver-dim/15 bg-black-surface/50 text-xs font-mono text-silver-subtle leading-relaxed space-y-1">
          <div className="flex items-center gap-1.5 text-silver-bright font-bold">
            <Shield className="w-3.5 h-3.5 text-crimson-laser" />
            <span>PRIVATE EDITORIAL WORKSPACE</span>
          </div>
          <p className="text-[11px] text-silver-dim">
            Restricted access for the portfolio owner to configure, edit, import, and export all live repository data and profiles.
          </p>
        </div>

        {/* Security Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-silver-subtle uppercase tracking-wider mb-2">
              SECURITY PASSKEY
            </label>
            <div className="relative">
              <input
                type="password"
                value={passkey}
                onChange={(e) => {
                  setPasskey(e.target.value);
                  setError(null);
                }}
                placeholder="Enter admin passkey..."
                autoFocus
                className="w-full px-4 py-3 rounded-lg bg-black-deep border border-silver-dim/30 text-silver-specular text-sm font-mono placeholder:text-silver-dim/50 focus:border-crimson-laser focus:outline-none focus:ring-1 focus:ring-crimson-laser transition-all"
              />
              <Key className="w-4 h-4 text-silver-dim absolute right-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg border border-crimson-laser/40 bg-crimson-dark/20 text-xs font-mono text-crimson-laser flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !passkey.trim()}
            className="w-full py-3 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs font-semibold tracking-wider hover:bg-crimson-vibrant hover:shadow-[0_0_20px_rgba(220,20,60,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Unlock className="w-4 h-4" />
            <span>AUTHENTICATE & ENTER STUDIO</span>
          </button>
        </form>

        {/* Quick Unlock for Local Dev / Owner Convenience */}
        <div className="pt-4 border-t border-silver-dim/15 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-silver-dim">
            <span>DEFAULT PASSKEY:</span>
            <code className="text-silver-bright bg-black-surface px-1.5 py-0.5 rounded border border-silver-dim/20">
              DHARSHAN_SYS_2027
            </code>
          </div>

          <button
            type="button"
            onClick={handleQuickUnlock}
            className="w-full py-2 rounded-lg border border-silver-dim/20 bg-black-surface text-silver-subtle hover:text-silver-bright hover:border-silver-dim/40 text-[11px] font-mono transition-all"
          >
            [1-CLICK OWNER VERIFICATION]
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2 text-silver-dim hover:text-silver-bright text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-crimson-laser" />
            <span>RETURN TO PUBLIC PORTFOLIO</span>
          </button>
        </div>
      </GlassPanel>
    </div>
  );
};
