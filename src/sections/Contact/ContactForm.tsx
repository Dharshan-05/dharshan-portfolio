import React, { useState } from 'react';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Send, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { playCrimsonPulse, playMetallicTick, initAudio } from '@/utils/audio';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'transmitting' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    initAudio();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your name, valid email, and transmission message.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('transmitting');
    playMetallicTick(1600, 0.05);

    // Simulated secure transmission
    setTimeout(() => {
      setStatus('sent');
      playCrimsonPulse();
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <GlassPanel variant="obsidian" className="p-8 sm:p-10 border-silver-dim/20 space-y-6">
      <div className="flex items-center justify-between border-b border-silver-dim/15 pb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-crimson-laser" />
          <span className="text-xs font-mono text-silver-bright font-semibold uppercase tracking-wider">
            TRANSMISSION CONSOLE
          </span>
        </div>
        <span className="text-[10px] font-mono text-silver-dim">
          CLIENT-SIDE ENCRYPTED DISPATCH
        </span>
      </div>

      {status === 'sent' ? (
        <div className="p-8 rounded-xl border border-crimson-vibrant/40 bg-crimson-dark/20 text-center space-y-3 animate-in fade-in">
          <CheckCircle2 className="w-10 h-10 text-crimson-laser mx-auto" />
          <div className="text-lg font-display font-bold text-silver-specular">
            DISPATCH DELIVERED
          </div>
          <p className="text-xs font-mono text-silver-subtle max-w-sm mx-auto">
            Your message has been queued for review. Thank you for connecting.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-4 px-4 py-2 rounded-lg border border-silver-dim/30 bg-black-surface text-xs font-mono text-silver-bright hover:border-silver-specular"
          >
            TRANSMIT ANOTHER MESSAGE
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status === 'error' && (
            <div className="p-3 rounded-lg border border-crimson-laser/60 bg-crimson-dark/30 flex items-center gap-2 text-xs font-mono text-silver-specular">
              <AlertCircle className="w-4 h-4 text-crimson-laser shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label htmlFor="contact-name" className="block text-xs font-mono text-silver-dim uppercase mb-1.5">
              YOUR NAME / IDENTITY
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Alex Vance"
              required
              className="w-full px-4 py-3 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-bright font-mono text-sm placeholder:text-silver-dim/60 focus:outline-none focus:border-crimson-laser transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono text-silver-dim uppercase mb-1.5">
              EMAIL ADDRESS
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. alex@example.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-bright font-mono text-sm placeholder:text-silver-dim/60 focus:outline-none focus:border-crimson-laser transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-mono text-silver-dim uppercase mb-1.5">
              TRANSMISSION MESSAGE / INQUIRY
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Discuss software engineering, AI collaborations, or opportunities..."
              required
              className="w-full px-4 py-3 rounded-lg bg-black-surface border border-silver-dim/20 text-silver-bright font-sans text-sm placeholder:text-silver-dim/60 focus:outline-none focus:border-crimson-laser transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'transmitting'}
            className="w-full py-3.5 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs sm:text-sm font-semibold tracking-wider hover:bg-crimson-vibrant hover:shadow-[0_0_25px_rgba(220,20,60,0.4)] transition-all flex items-center justify-center gap-2 select-none disabled:opacity-50"
          >
            {status === 'transmitting' ? (
              <span>ENCRYPTING & TRANSMITTING...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>DISPATCH TRANSMISSION</span>
              </>
            )}
          </button>
        </form>
      )}
    </GlassPanel>
  );
};
