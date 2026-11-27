/**
 * DHARSHAN.SYS — SYNTHETIC METALLIC AUDIO ENGINE
 * Uses Web Audio API directly to produce subtle, restrained metallic UI tones.
 * Zero external audio assets required. Muted by default or controlled via user toggle.
 */

let audioCtx: AudioContext | null = null;
let isAudioEnabled = false;

export function initAudio() {
  if (typeof window === 'undefined') return;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
}

export function setAudioEnabled(enabled: boolean) {
  isAudioEnabled = enabled;
  if (enabled && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

export function getAudioEnabled(): boolean {
  return isAudioEnabled;
}

export function playMetallicTick(frequency = 1200, duration = 0.04) {
  if (!isAudioEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    filter.Q.setValueAtTime(8, audioCtx.currentTime);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio errors gracefully
  }
}

export function playCrimsonPulse() {
  if (!isAudioEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch {
    // Ignore audio errors gracefully
  }
}
