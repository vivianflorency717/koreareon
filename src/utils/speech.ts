export function speakKorean(
  text: string,
  options?: { rate?: number; onEnd?: () => void }
): void {
  const rate = options?.rate ?? 1.0;
  const onEnd = options?.onEnd;

  if (typeof window === 'undefined') {
    onEnd?.();
    return;
  }

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = rate;

      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith('ko')
      );
      if (koVoice) {
        utterance.voice = koVoice;
      }

      let finished = false;
      const done = () => {
        if (!finished) {
          finished = true;
          onEnd?.();
        }
      };

      utterance.onend = done;
      utterance.onerror = done;

      window.speechSynthesis.speak(utterance);

      // Safety fallback in case a headless browser never fires onend
      window.setTimeout(done, Math.max(900, Math.round((text.length * 140) / rate)));
      return;
    } catch {
      // Fallback to gentle tone below
    }
  }

  playSoftChime();
  if (onEnd) {
    window.setTimeout(onEnd, 700);
  }
}

export function playSoftChime(): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio context restrictions
  }
}
