import { useEffect, useState } from 'react';
import { COURSES } from '../data/koreanData';
import type { AppView, CourseId } from '../types';
import { speakKorean } from '../utils/speech';

interface CourseLessonViewProps {
  courseId: CourseId;
  masteredCardIds: string[];
  onToggleMastered: (cardId: string) => void;
  onCardAdvance: () => void;
  onNavigate: (view: AppView) => void;
}

export function CourseLessonView({
  courseId,
  masteredCardIds,
  onToggleMastered,
  onCardAdvance,
  onNavigate,
}: CourseLessonViewProps) {
  const course = COURSES[courseId];
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
  }, [courseId]);

  const card = course.cards[currentIdx] ?? course.cards[0];
  const isMastered = masteredCardIds.includes(card.id);
  const step = currentIdx + 1;
  const total = course.cards.length;
  const progressPct = Math.round((step / total) * 1000) / 10;

  // Show the next 3 cards in the deck
  const upNextIndices = [1, 2, 3].map((offset) => (currentIdx + offset) % total);

  const handleSelectItem = (idx: number) => {
    setCurrentIdx(idx);
    speakKorean(course.cards[idx].hangul);
  };

  const handleNextCard = () => {
    onCardAdvance();
    setCurrentIdx((prev) => (prev + 1) % total);
  };

  const badgeText = isMastered
    ? 'Mastered'
    : card.badge ?? course.defaultBadge;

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

          <h1 className="font-title text-title-md text-light-on-surface truncate">
            {course.title}
          </h1>

          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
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

      {/* Main Lesson Content */}
      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        {/* Featured Flashcard */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg">
          <div className="w-full flex items-center justify-between">
            <span
              role="status"
              className={`inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs ${
                isMastered
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-variant text-light-on-surface-variant'
              }`}
            >
              {isMastered && (
                <span
                  className="material-symbols-outlined icon-filled text-label-lg text-success"
                  aria-hidden="true"
                >
                  check_circle
                </span>
              )}
              <span className="font-label text-label-md">{badgeText}</span>
            </span>

            <button
              type="button"
              onClick={() => speakKorean(card.hangul)}
              aria-label="Play pronunciation audio"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                volume_up
              </span>
            </button>
          </div>

          <div className="py-gutter-lg flex flex-col items-center gap-gutter-sm">
            <p className="font-hangul text-hangul-lg-mobile text-light-on-surface text-balance">
              {card.hangul}
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {card.roman}
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {card.meaning}
            </h2>
          </div>

          <div className="w-full rounded-md bg-light-surface-container-low p-gutter-lg text-left">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {card.tip}
            </p>
          </div>
        </article>

        {/* Lesson Items List */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">
              {course.upNextHeading}
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              3 {course.upNextUnitLabel}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {upNextIndices.map((idx) => {
              const item = course.cards[idx];
              const itemMastered = masteredCardIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(idx)}
                  className="w-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-baseline gap-gutter-sm flex-wrap">
                      <span className="font-hangul text-title-lg text-light-on-surface">
                        {item.hangul}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.roman}
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-on-surface">
                      {item.meaning}
                      {itemMastered ? ' • Mastered' : ''}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface shrink-0"
                    aria-hidden="true"
                  >
                    volume_up
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Sticky Bottom Action Bar */}
      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-lg flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={() => onToggleMastered(card.id)}
          className={`flex-1 inline-flex items-center justify-center gap-gutter-sm rounded-full border px-gutter-lg py-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer whitespace-nowrap ${
            isMastered
              ? 'bg-success-container text-on-success-container border-success'
              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
          }`}
        >
          <span className="font-label text-label-lg">
            {isMastered ? 'Mastered' : 'Mark Mastered'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleNextCard}
          className="flex-1 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <span className="font-label text-label-lg">Next Card</span>
        </button>
      </footer>
    </div>
  );
}
