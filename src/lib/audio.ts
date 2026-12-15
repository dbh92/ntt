/**
 * Phát âm tiếng Trung.
 * 1. Nếu có file mp3 tạo sẵn (public/audio/manifest.json: { "你好": "abc.mp3" }) → phát file.
 * 2. Nếu không → dùng giọng đọc của trình duyệt (Web Speech API).
 * Sau này chỉ cần chạy script tạo audio (Azure TTS / thu âm) là toàn site tự dùng audio thật.
 */

let manifest: Record<string, string> | null = null;
let manifestPromise: Promise<Record<string, string>> | null = null;
let voicePromise: Promise<SpeechSynthesisVoice | null> | null = null;
let currentAudio: HTMLAudioElement | null = null;

function loadManifest() {
  if (manifest) return Promise.resolve(manifest);
  manifestPromise ??= fetch("/audio/manifest.json")
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((m: Record<string, string>) => (manifest = m));
  return manifestPromise;
}

const PREFERRED = [/xiaoxiao/i, /xiaoyi/i, /yunxi/i, /google\s*(普通话|mandarin)/i, /tingting/i, /huihui/i, /yaoyao/i, /lili/i];

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const mainland = voices.filter((v) => /^zh[-_](CN|Hans)/i.test(v.lang) || /^cmn/i.test(v.lang));
  const pool = mainland.length ? mainland : voices.filter((v) => /^zh/i.test(v.lang) && !/HK|yue/i.test(v.lang));
  for (const re of PREFERRED) {
    const v = pool.find((x) => re.test(x.name));
    if (v) return v;
  }
  return pool.find((v) => /online|natural|neural/i.test(v.name)) ?? pool[0] ?? null;
}

export function getVoice(): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve(null);
  voicePromise ??= new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const done = () => resolve(pickVoice(synth.getVoices()));
    if (synth.getVoices().length) return done();
    const timer = setTimeout(done, 1500);
    synth.addEventListener(
      "voiceschanged",
      () => {
        clearTimeout(timer);
        done();
      },
      { once: true },
    );
  });
  return voicePromise;
}

export function stopSpeaking() {
  if (typeof window === "undefined") return;
  currentAudio?.pause();
  currentAudio = null;
  window.speechSynthesis?.cancel();
}

export type SpeakOptions = { rate?: number; onStart?: () => void; onEnd?: () => void };

export async function speak(text: string, { rate = 0.9, onStart, onEnd }: SpeakOptions = {}): Promise<boolean> {
  if (typeof window === "undefined") return false;
  stopSpeaking();
  const clean = text.trim();
  if (!clean) return false;

  const m = await loadManifest();
  const file = m[clean];
  if (file) {
    const audio = new Audio(`/audio/${file}`);
    audio.playbackRate = rate < 0.8 ? 0.75 : 1;
    currentAudio = audio;
    audio.onplay = () => onStart?.();
    audio.onended = () => onEnd?.();
    audio.onerror = () => onEnd?.();
    try {
      await audio.play();
      return true;
    } catch {
      /* rơi xuống TTS */
    }
  }

  if (!("speechSynthesis" in window)) {
    onEnd?.();
    return false;
  }
  const voice = await getVoice();
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = voice?.lang ?? "zh-CN";
  if (voice) u.voice = voice;
  u.rate = rate;
  u.onstart = () => onStart?.();
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
  return true;
}

/* ----------------------------- Nhận dạng giọng nói ----------------------------- */

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const stripPunct = (s: string) => s.replace(/[\s\p{P}\p{S}]/gu, "");

/** Độ giống nhau 0..1 giữa câu nói được và câu mẫu (theo dãy con chung dài nhất) */
export function similarity(said: string, target: string): number {
  const a = [...stripPunct(said)];
  const b = [...stripPunct(target)];
  if (!a.length || !b.length) return 0;
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length] / Math.max(a.length, b.length);
}
