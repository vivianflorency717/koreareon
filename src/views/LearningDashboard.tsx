import { AppShellHeader } from '../components/AppShellHeader';
import { BottomNav } from '../components/BottomNav';
import type { AppView } from '../types';

interface LearningDashboardProps {
  streakDays: number;
  dailyMinutes: number;
  dailyGoalMinutes: number;
  wordsLearned: number;
  quizAccuracy: number;
  completedListeningCount: number;
  completedSpeakingCount: number;
  completedReadingCount: number;
  onNavigate: (view: AppView) => void;
}

export function LearningDashboard({
  streakDays,
  dailyMinutes,
  dailyGoalMinutes,
  wordsLearned,
  quizAccuracy,
  completedListeningCount,
  completedSpeakingCount,
  completedReadingCount,
  onNavigate,
}: LearningDashboardProps) {
  const goalPct = Math.min(
    100,
    Math.round((dailyMinutes / dailyGoalMinutes) * 100)
  );
  const remaining = Math.max(0, dailyGoalMinutes - dailyMinutes);

  const listeningPct = Math.min(100, 85 + completedListeningCount * 2);
  const speakingPct = Math.min(100, 94 + completedSpeakingCount);
  const readingPct = Math.min(100, 78 + completedReadingCount * 5);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-light-surface">
      <AppShellHeader
        streakDays={streakDays}
        dailyMinutes={dailyMinutes}
        dailyGoalMinutes={dailyGoalMinutes}
        currentView="dashboard"
        onNavigate={onNavigate}
      />

      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        <section className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              Learning Dashboard
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Build listening, speaking, and reading fluency together.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-md">Courses</span>
          </button>
        </section>

        {/* Daily Goal Summary Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Today&apos;s Goal
            </h2>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              {dailyMinutes} / {dailyGoalMinutes} min
            </span>
          </header>
          <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
            <div
              className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {remaining > 0
              ? `${remaining} minutes left to complete your daily Korean practice.`
              : 'Daily goal complete! Great work keeping your streak alive.'}
          </p>
        </article>

        {/* 2x2 Skill Practice Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Practice Modes
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              4 skills
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md items-stretch">
            {/* Listening */}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'listening' })}
              className="h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <header className="w-full flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-variant text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    headphones
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {listeningPct}%
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Listening
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  6 audio drills
                </p>
              </div>
            </button>

            {/* Speaking */}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'speaking' })}
              className="h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <header className="w-full flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    mic
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {speakingPct}%
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Speaking
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  6 phrase checks
                </p>
              </div>
            </button>

            {/* Reading */}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'reading' })}
              className="h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <header className="w-full flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-variant text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    auto_stories
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {readingPct}%
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Reading
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  4 short signs
                </p>
              </div>
            </button>

            {/* Vocabulary */}
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'course', courseId: 'greetings' })
              }
              className="h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              <header className="w-full flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    style
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {quizAccuracy}%
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Vocabulary
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {wordsLearned} cards
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Recommended Next Action Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Recommended • Travel
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Ordering at a Cafe
              </h2>
            </div>
            <span className="font-hangul text-hangul-md text-light-on-surface shrink-0">
              카페
            </span>
          </header>

          <footer className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              5 min session
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'speaking' })}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Start Practice</span>
            </button>
          </footer>
        </article>
      </main>

      <BottomNav activeTab="courses" onNavigate={onNavigate} />
    </div>
  );
}
