let cachedJapaneseVoice: SpeechSynthesisVoice | null = null;
let voicesListenerBound = false;
let sharedAudioCtx: AudioContext | null = null;

function resolveJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exact = voices.find((v) => v.lang.toLowerCase() === 'ja-jp');
  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
  cachedJapaneseVoice = exact ?? prefix ?? null;
  return cachedJapaneseVoice;
}

function bindVoicesListener(): void {
  if (
    voicesListenerBound ||
    typeof window === 'undefined' ||
    !('speechSynthesis' in window)
  ) {
    return;
  }
  voicesListenerBound = true;
  resolveJapaneseVoice();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    resolveJapaneseVoice();
  });
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasJapaneseVoice(): boolean {
  if (!isSpeechSupported()) return false;
  return Boolean(cachedJapaneseVoice ?? resolveJapaneseVoice());
}

export function stopJapaneseSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech errors
  }
}

export function speakJapanese(kanaText: string, rate = 0.95): boolean {
  if (!isSpeechSupported() || !kanaText.trim()) return false;

  try {
    bindVoicesListener();
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(kanaText);
    utterance.lang = 'ja-JP';
    utterance.rate = Math.min(1.4, Math.max(0.65, rate));
    utterance.pitch = 1.0;

    const voice = cachedJapaneseVoice ?? resolveJapaneseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function playBeatTone(accent = false): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }

    const now = sharedAudioCtx.currentTime;
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(accent ? 880 : 540, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 360 : 220, now + 0.055);

    gain.gain.setValueAtTime(accent ? 0.22 : 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  } catch {
    // AudioContext blocked or unsupported
  }
}
