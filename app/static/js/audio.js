// Synthesized beeps (Web Audio): no asset files, and unlock() on a tap makes iOS happy.
let ctx;
let timer;
let muted = false;

export const setMuted = (m) => { muted = m; };

export function unlock() {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
}

function tone(freq, dur, type = "sine", gain = 0.2) {
  if (muted || !ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + dur);
}

// Beep gap shrinks exponentially from 2s to ~250ms as progress goes 0 -> 1; pitch stays fixed.
const gap = (p) => 2000 * Math.pow(0.125, p);

// getProgress() -> 0..1; onBeep(progress) lets the UI pulse in sync.
export function startBeeps(getProgress, onBeep) {
  stopBeeps();
  const loop = () => {
    const p = Math.min(getProgress(), 1);
    tone(800, 0.09);
    onBeep?.(p);
    timer = setTimeout(loop, gap(p));
  };
  loop();
}

export function stopBeeps() {
  clearTimeout(timer);
  timer = null;
}

export function buzzer() {
  stopBeeps();
  tone(110, 1.1, "sawtooth", 0.4);
  tone(116, 1.1, "sawtooth", 0.4);
}

export function ding() {
  tone(880, 0.12, "triangle", 0.3);
  setTimeout(() => tone(1320, 0.18, "triangle", 0.3), 90);
}
