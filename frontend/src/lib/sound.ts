/**
 * Plays a soft, subtle two-note luxury chime using the Web Audio API.
 * Fails silently if the browser blocks audio before user interaction.
 */
export function playConciergeChime(type: "open" | "message" = "open"): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const notes = type === "open" ? [659.25, 880.0] : [783.99, 1046.5];

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-24, now);
    compressor.knee.setValueAtTime(12, now);
    compressor.ratio.setValueAtTime(12, now);
    compressor.attack.setValueAtTime(0.002, now);
    compressor.release.setValueAtTime(0.12, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(2.5, now);

    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09;

      // Primary rich chime tone
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(freq, start);
      gain1.gain.setValueAtTime(0.001, start);
      gain1.gain.exponentialRampToValueAtTime(1.0, start + 0.008);
      gain1.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc1.connect(gain1);
      gain1.connect(compressor);
      osc1.start(start);
      osc1.stop(start + 0.45);

      // Octave shimmer harmonic (projects much louder on laptop speakers)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, start);
      gain2.gain.setValueAtTime(0.001, start);
      gain2.gain.exponentialRampToValueAtTime(0.7, start + 0.008);
      gain2.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc2.connect(gain2);
      gain2.connect(compressor);
      osc2.start(start);
      osc2.stop(start + 0.38);
    });

    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 750);
  } catch {
    // Ignore autoplay or AudioContext restrictions
  }
}
