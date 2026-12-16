import { useState } from 'react';
import { READING_PASSAGES } from '../data/koreanData';
import type { AppView } from '../types';
import { speakKorean } from '../utils/speech';

interface ReadingPracticeViewProps {
  onCompletePassage: (passageId: string) => void;
  onNavigate: (view: AppView) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C'];

export function ReadingPracticeView({
  onCompletePassage,
  onNavigate,
}: ReadingPracticeViewProps) {
  const [passageIdx, setPassageIdx] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [picked, setPicked] = useState<number | null>(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const passage = READING_PASSAGES[passageIdx];
  const step = passageIdx + 1;
  const total = READING_PASSAGES.length;
  const progressPct = Math.round((step / total) * 100);

  const handleCheck = () => {
    if (picked === null) return;
    if (picked === passage.correctIndex) {
      setStatus('correct');
      onCompletePassage(passage.id);
    } else {
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    setPassageIdx((prev) => (prev + 1) % total);
    setPicked(null);
    setStatus('idle');
    setShowHint(true);
  };

  const badgeLabel =
    status === 'correct'
      ? passage.correctFeedback
      : status === 'wrong'
        ? passage.wrongFeedback
        : passage.contextBadge;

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
            Reading Practice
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
        {/* Korean Passage Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span
              role="status"
              className={`inline-flex items-center rounded-full px-gutter-md py-gutter-xs ${
                status === 'correct'
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-variant text-light-on-surface-variant'
              }`}
            >
              <span className="font-label text-label-md">{badgeLabel}</span>
            </span>

            <button
              type="button"
              onClick={() => speakKorean(passage.hangul)}
              aria-label="Read passage aloud"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                volume_up
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-hangul text-hangul-md text-light-on-surface text-pretty">
              {passage.hangul}
            </p>
            {showHint && (
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {passage.roman}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Key word: {passage.keyWord}
            </span>
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="rounded-full bg-light-surface-container-low text-light-on-surface px-gutter-md py-gutter-xs border border-light-outline-variant transition-colors duration-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-md">
                {showHint ? 'Toggle Hint' : 'Show Hint'}
              </span>
            </button>
          </div>
        </article>

        {/* Comprehension Question */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-light-on-surface text-balance">
            {passage.question}
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {passage.options.map((option, idx) => {
              const isSelected = picked === idx;
              const isCorrectChoice = status === 'correct' && isSelected;
              return (
                <button
                  key={`${passage.id}-opt-${idx}`}
                  type="button"
                  onClick={() => {
                    setPicked(idx);
                    setStatus('idle');
                  }}
                  className={`w-full text-left rounded-lg border p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                    isCorrectChoice
                      ? 'bg-success-container border-success'
                      : isSelected
                        ? 'bg-light-secondary-container border-light-outline'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className={`font-title text-title-md ${
                      isCorrectChoice
                        ? 'text-on-success-container'
                        : isSelected
                          ? 'text-light-on-secondary-container'
                          : 'text-light-on-surface'
                    }`}
                  >
                    {option}
                  </span>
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
          </div>
        </section>
      </main>

      {/* Sticky Bottom Primary Action */}
      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-lg">
        {status === 'correct' ? (
          <button
            type="button"
            onClick={handleNext}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {step === total ? 'Restart Reading' : 'Next Passage'}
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
