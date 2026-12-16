import { useCallback, useEffect, useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/koreanData';
import type { AppView } from '../types';
import { speakKorean } from '../utils/speech';

interface QuizFlowViewProps {
  onQuizComplete: (score: number, total: number) => void;
  onNavigate: (view: AppView) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizFlowView({
  onQuizComplete,
  onNavigate,
}: QuizFlowViewProps) {
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[qIdx];
  const step = qIdx + 1;
  const progressPct = isCompleted ? 100 : Math.round((step / total) * 100);

  const chooseAnswer = useCallback(
    (idx: number) => {
      if (isCompleted) return;
      setSelectedIdx(idx);
      if (idx === q.correct && !answeredCurrent) {
        setScore((prev) => prev + 1);
      }
      setAnsweredCurrent(true);
    },
    [answeredCurrent, isCompleted, q.correct]
  );

  const handleNextQuestion = useCallback(() => {
    if (qIdx + 1 >= total) {
      setIsCompleted(true);
      onQuizComplete(score, total);
      return;
    }
    setQIdx((prev) => prev + 1);
    setSelectedIdx(null);
    setAnsweredCurrent(false);
  }, [onQuizComplete, qIdx, score, total]);

  const handleRestart = () => {
    setQIdx(0);
    setScore(0);
    setSelectedIdx(null);
    setAnsweredCurrent(false);
    setIsCompleted(false);
  };

  // Support A/B/C/D or 1/2/3/4 keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isCompleted) return;
      const key = e.key.toUpperCase();
      const letterIdx = OPTION_LETTERS.indexOf(key);
      if (letterIdx !== -1) {
        chooseAnswer(letterIdx);
        return;
      }
      const numIdx = ['1', '2', '3', '4'].indexOf(key);
      if (numIdx !== -1) {
        chooseAnswer(numIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chooseAnswer, isCompleted]);

  const isCorrectSelected = selectedIdx === q.correct;
  const finalPct = Math.round((score / total) * 100);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-light-surface">
      {/* Quiz Task Flow Header */}
      <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            aria-label="Close quiz"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>

          <h1 className="font-title text-title-md text-light-on-surface">
            All Courses Quiz
          </h1>

          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {isCompleted ? `${total} / ${total}` : `${step} / ${total}`}
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-light-surface-container-low overflow-hidden">
          <div
            className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Quiz Prompt & Choices */}
      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        {!isCompleted ? (
          <>
            {/* Prompt Card */}
            <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
              <div className="w-full flex items-center justify-between gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center rounded-full bg-light-surface-variant text-light-on-surface-variant px-gutter-md py-gutter-xs"
                >
                  <span className="font-label text-label-md">{q.course}</span>
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  Score: {score}
                </span>
              </div>

              <span className="font-label text-label-md text-light-on-surface-variant">
                Choose the English meaning
              </span>

              <div className="py-gutter-sm flex flex-col items-center gap-gutter-xs">
                <p className="font-hangul text-hangul-lg-mobile text-light-on-surface">
                  {q.hangul}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {q.roman}
                </p>
              </div>

              <button
                type="button"
                onClick={() => speakKorean(q.hangul)}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  volume_up
                </span>
                <span className="font-label text-label-md">Listen</span>
              </button>
            </article>

            {/* Answer Options */}
            <section
              className="flex flex-col gap-gutter-sm"
              aria-label="Answer choices"
            >
              {q.options.map((option, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === q.correct;

                let cardStyle =
                  'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low';
                let labelStyle = 'text-light-on-surface';

                if (isSelected && isCorrect) {
                  cardStyle = 'bg-success-container border-success';
                  labelStyle = 'text-on-success-container';
                } else if (isSelected && !isCorrect) {
                  cardStyle = 'bg-light-secondary-container border-light-outline';
                  labelStyle = 'text-light-on-secondary-container';
                }

                return (
                  <button
                    key={`${q.hangul}-opt-${idx}`}
                    type="button"
                    onClick={() => chooseAnswer(idx)}
                    className={`w-full text-left rounded-lg border p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${cardStyle}`}
                  >
                    <span className={`font-title text-title-md ${labelStyle}`}>
                      {option}
                    </span>

                    {isSelected ? (
                      <span
                        className={`material-symbols-outlined icon-filled text-title-lg ${
                          isCorrect
                            ? 'text-success'
                            : 'text-light-on-secondary-container'
                        }`}
                        aria-hidden="true"
                      >
                        {isCorrect ? 'check_circle' : 'close'}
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

            {/* Inline Feedback Banner */}
            {selectedIdx !== null && (
              <div
                className={`rounded-lg p-gutter-lg flex items-center gap-gutter-md ${
                  isCorrectSelected
                    ? 'bg-success-container'
                    : 'bg-light-secondary-container'
                }`}
              >
                <span
                  className={`material-symbols-outlined icon-filled text-title-lg ${
                    isCorrectSelected
                      ? 'text-success'
                      : 'text-light-on-secondary-container'
                  }`}
                  aria-hidden="true"
                >
                  {isCorrectSelected ? 'verified' : 'info'}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-title text-title-md ${
                      isCorrectSelected
                        ? 'text-on-success-container'
                        : 'text-light-on-secondary-container'
                    }`}
                  >
                    {isCorrectSelected ? 'Correct' : 'Try again'}
                  </span>
                  <p
                    className={`font-body text-body-md ${
                      isCorrectSelected
                        ? 'text-on-success-container'
                        : 'text-light-on-secondary-container'
                    }`}
                  >
                    {q.hangul} ({q.roman}) means {q.options[q.correct]}.
                  </p>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Completion Summary Card */
          <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-success-container text-success">
              <span
                className="material-symbols-outlined icon-filled text-headline-lg-mobile"
                aria-hidden="true"
              >
                emoji_events
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                All {total} Questions Complete!
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant tabular-nums">
                You scored {score} out of {total} ({finalPct}%).
              </p>
            </div>
            <div className="w-full flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleRestart}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  Retake {total}-Question Quiz
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'home' })}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-xl py-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
              >
                <span className="font-label text-label-lg">Back to Courses</span>
              </button>
            </div>
          </article>
        )}
      </main>

      {/* Sticky Bottom Primary Action */}
      {!isCompleted && (
        <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-lg">
          <button
            type="button"
            onClick={handleNextQuestion}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {step === total ? 'Finish Quiz' : 'Next Question'}
            </span>
          </button>
        </footer>
      )}
    </div>
  );
}
