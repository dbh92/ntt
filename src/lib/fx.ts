/** Âm thanh phản hồi nhỏ bằng Web Audio – không cần file */
let ctx: AudioContext | null = null;

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", gain = 0.08) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + start);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + start);
  o.stop(ctx.currentTime + start + dur + 0.05);
}

export function playFx(kind: "correct" | "wrong" | "complete") {
  if (typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (kind === "correct") {
      tone(784, 0, 0.12);
      tone(1175, 0.09, 0.2);
    } else if (kind === "wrong") {
      tone(220, 0, 0.18, "triangle", 0.07);
      tone(180, 0.12, 0.22, "triangle", 0.07);
    } else {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3));
    }
  } catch {
    /* bỏ qua */
  }
}
