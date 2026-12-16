import { useState } from 'react';
import { LISTENING_DRILLS } from '../data/koreanData';
import type { AppView } from '../types';
import { speakKorean } from '../utils/speech';

interface ListeningPracticeViewProps {
  onCompleteDrill: (drillId: string) => void;
  onNavigate: (view: AppView) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function ListeningPracticeView({
  onCompleteDrill,
  onNavigate,
}: ListeningPracticeViewProps) {
  const [drillIdx, setDrillIdx] = useState(0);
  const [rate, setRate] = useState<0.8 | 1.0>(1.0);
  const [picked, setPicked] = useState<number | null>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<
    'idle' | 'correct' | 'wrong'
  >('idle');

  const drill = LISTENING_DRILLS[drillIdx];
  const step = drillIdx + 1;
  const total = LISTENING_DRILLS.length;
  const progressPct = Math.round((step / total) * 100);

  const handlePlay = () => {
    setIsPlaying(true);
    speakKorean(drill.promptHangul, {
      rate,
      onEnd: () => setIsPlaying(false),
    });
  };

  const handlePick = (idx: number) => {
    setPicked(idx);
    setCheckedStatus('idle');
  };

  const handleCheck = () => {
    if (picked === null) return;
    if (picked === drill.correctIndex) {
      setCheckedStatus('correct');
      onCompleteDrill(drill.id);
    } else {
      setCheckedStatus('wrong');
    }
  };

  const handleNext = () => {
    const nextIdx = (drillIdx + 1) % total;
    setDrillIdx(nextIdx);
    setPicked(null);
    setCheckedStatus('idle');
    setIsPlaying(false);
  };

  const statusText = isPlaying
    ? 'Playing...'
    : checkedStatus === 'correct'
      ? 'Correct!'
      : checkedStatus === 'wrong'
        ? 'Try again'
        : 'Listen & Choose';

  const hintText =
    checkedStatus === 'correct'
      ? `${drill.promptHangul} means "${drill.meaning}"`
      : checkedStatus === 'wrong'
        ? drill.hintOnWrong
        : picked !== null
          ? 'Choice selected. Tap Check Answer below.'
          : 'Tap to hear the native speaker, then pick the matching phrase.';

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-light-surface">
      {/* Contextual Task Flow Header */}
      <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            aria-label="Back to courses"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <h1 className="font-title text-title-md text-light-on-surface">
            Listening Practice
          </h1>

          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {step} / {total}
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-light-surface-container-low overflow-hidden">
          <div
            className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        {/* Audio Prompt Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg">
          <div className="w-full flex items-center justify-between">
            <span
              role="status"
              className={`inline-flex items-center rounded-full px-gutter-md py-gutter-xs ${
                checkedStatus === 'correct'
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-variant text-light-on-surface-variant'
              }`}
            >
              <span className="font-label text-label-md">{statusText}</span>
            </span>

            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              {drill.duration}
            </span>
          </div>

          <div className="flex flex-col items-center gap-gutter-md py-gutter-sm">
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play Korean audio clip"
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
            >
              <span
                className="material-symbols-outlined icon-filled text-headline-lg-mobile"
                aria-hidden="true"
              >
                {isPlaying ? 'graphic_eq' : 'play_arrow'}
              </span>
            </button>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {hintText}
            </p>
          </div>

          {/* Playback Speed Toggle */}
          <div
            role="tablist"
            aria-label="Playback speed"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low p-gutter-xs border border-light-outline-variant"
          >
            <button
              role="tab"
              aria-selected={rate === 0.8}
              type="button"
              onClick={() => setRate(0.8)}
              className={`rounded-full px-gutter-lg py-gutter-xs transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                rate === 0.8
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-md tabular-nums">
                0.8x Slow
              </span>
            </button>
            <button
              role="tab"
              aria-selected={rate === 1.0}
              type="button"
              onClick={() => setRate(1.0)}
              className={`rounded-full px-gutter-lg py-gutter-xs transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                rate === 1.0
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-md tabular-nums">
                1.0x Normal
              </span>
            </button>
          </div>
        </article>

        {/* Phrase Choices */}
        <section
          className="flex flex-col gap-gutter-sm"
          aria-label="Korean phrase choices"
        >
          {drill.options.map((opt, idx) => {
            const isSelected = picked === idx;
            const isCorrectChoice =
              checkedStatus === 'correct' && isSelected;
            return (
              <button
                key={`${drill.id}-${opt.hangul}`}
                type="button"
                onClick={() => handlePick(idx)}
                className={`w-full text-left rounded-lg border p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                  isCorrectChoice
                    ? 'bg-success-container border-success'
                    : isSelected
                      ? 'bg-light-secondary-container border-light-outline'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-hangul text-title-lg ${
                      isCorrectChoice
                        ? 'text-on-success-container'
                        : isSelected
                          ? 'text-light-on-secondary-container'
                          : 'text-light-on-surface'
                    }`}
                  >
                    {opt.hangul}
                  </span>
                  <span
                    className={`font-body text-body-md ${
                      isCorrectChoice
                        ? 'text-on-success-container'
                        : isSelected
                          ? 'text-light-on-secondary-container'
                          : 'text-light-on-surface-variant'
                    }`}
                  >
                    {opt.roman}
                  </span>
                </div>
                {isSelected ? (
                  <span
                    className={`material-symbols-outlined icon-filled text-title-lg ${
                      isCorrectChoice
                        ? 'text-success'
                        : 'text-light-on-secondary-container'
                    }`}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                ) : (
                  <span className="font-label text-label-md text-light-outline">
                    {OPTION_LETTERS[idx]}
                  </span>
                )}
              </button>
            );
          })}
        </section>
      </main>

      {/* Sticky Bottom Primary Action */}
      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-lg flex items-center gap-gutter-md">
        {checkedStatus === 'correct' ? (
          <button
            type="button"
            onClick={handleNext}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {step === total ? 'Restart Drills' : 'Next Drill'}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCheck}
            disabled={picked === null}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <span className="font-label text-label-lg">Check Answer</span>
          </button>
        )}
      </footer>
    </div>
  );
}
