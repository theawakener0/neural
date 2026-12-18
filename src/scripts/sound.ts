// Tiny WebAudio synth — no audio files, just short quiet blips.
let ctx: AudioContext | null = null;
let enabled = (() => {
  try { return localStorage.getItem('paperlab-sound') !== 'off'; } catch { return true; }
})();

export function isSoundEnabled() { return enabled; }
export function setSoundEnabled(v: boolean) {
  enabled = v;
  try { localStorage.setItem('paperlab-sound', v ? 'on' : 'off'); } catch {}
  if (v) ensureCtx();
}

function ensureCtx(): AudioContext | null {
  if (!enabled) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function blip(freq: number, dur = 0.09, type: OscillatorType = 'sine', gain = 0.05, when = 0) {
  const c = ensureCtx();
  if (!c) return;
  const t = c.currentTime + when;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** short tick, e.g. drag snap */
export const tick = () => blip(760, 0.045, 'triangle', 0.015);
/** scale pitch with activation 0..1 */
export const pop = (activation = 0.5) => blip(300 + activation * 420, 0.1, 'sine', 0.03);
/** soft thock for unlocks */
export const thock = () => { blip(170, 0.09, 'triangle', 0.035); blip(95, 0.12, 'sine', 0.025, 0.01); };
/** gentle error buzz */
export const buzz = () => blip(135, 0.14, 'square', 0.012);
/** one quiet two-note confirmation for success */
export const chime = () => { blip(523, 0.16, 'sine', 0.028, 0); blip(784, 0.2, 'sine', 0.028, 0.1); };
