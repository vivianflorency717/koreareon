import { AppShellHeader } from '../components/AppShellHeader';
import { BottomNav } from '../components/BottomNav';
import { COURSES } from '../data/koreanData';
import type { AppView, CourseId } from '../types';

interface ProgressTrackerViewProps {
  streakDays: number;
  dailyMinutes: number;
  dailyGoalMinutes: number;
  weeklyMinutes: number[];
  totalWeeklyMinutes: number;
  wordsLearned: number;
  weeklyWordsAdded: number;
  quizAccuracy: number;
  quizzesCompleted: number;
  getCoursePercent: (courseId: CourseId) => number;
  onNavigate: (view: AppView) => void;
}

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const TRACKED_COURSES: CourseId[] = [
  'hangul',
  'greetings',
  'numbers',
  'colors',
  'travel',
  'food',
];

export function ProgressTrackerView({
  streakDays,
  dailyMinutes,
  dailyGoalMinutes,
  weeklyMinutes,
  totalWeeklyMinutes,
  wordsLearned,
  weeklyWordsAdded,
  quizAccuracy,
  quizzesCompleted,
  getCoursePercent,
  onNavigate,
}: ProgressTrackerViewProps) {
  const maxDayMin = Math.max(26, ...weeklyMinutes);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-light-surface">
      <AppShellHeader
        streakDays={streakDays}
        dailyMinutes={dailyMinutes}
        dailyGoalMinutes={dailyGoalMinutes}
        currentView="progress"
        onNavigate={onNavigate}
      />

      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
            Your Progress
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {streakDays}-day study streak. Keep {dailyGoalMinutes} minutes daily
            to stay on track.
          </p>
        </section>

        {/* Weekly Activity Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Weekly Study
            </h2>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              {totalWeeklyMinutes} min total
            </span>
          </header>

          {/* 7-Day Bar Chart */}
          <div className="grid grid-cols-7 gap-gutter-sm items-end h-28 pt-gutter-sm">
            {DAY_LABELS.map((day, idx) => {
              const mins = weeklyMinutes[idx] ?? 0;
              const heightPct = Math.max(
                20,
                Math.min(100, Math.round((mins / maxDayMin) * 100))
              );
              const isToday = idx === 6;
              const isLowDay = mins < 14;
              const barColor = isToday
                ? 'bg-light-secondary-container'
                : isLowDay
                  ? 'bg-light-surface-variant'
                  : 'bg-light-primary';

              return (
                <div
                  key={`${day}-${idx}`}
                  title={`${mins} min`}
                  className="flex flex-col items-center gap-gutter-xs h-full justify-end"
                >
                  <div
                    className={`w-full rounded-sm ${barColor} transition-all duration-surface-enter`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span
                    className={`font-label text-label-sm ${
                      isToday ? 'text-light-on-surface' : 'text-light-outline'
                    }`}
                  >
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        {/* 2-Column Summary Metrics */}
        <section className="grid grid-cols-2 gap-gutter-md items-stretch">
          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Words Learned
            </span>
            <p className="font-headline text-headline-lg-mobile text-light-on-surface tabular-nums">
              {wordsLearned}
            </p>
            <span className="font-label text-label-md text-success tabular-nums">
              +{weeklyWordsAdded} this week
            </span>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Quiz Accuracy
            </span>
            <p className="font-headline text-headline-lg-mobile text-light-on-surface tabular-nums">
              {quizAccuracy}%
            </p>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              {quizzesCompleted} quizzes
            </span>
          </article>
        </section>

        {/* Course Mastery Breakdown */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-light-on-surface">
            Course Mastery
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {TRACKED_COURSES.map((courseId) => {
              const course = COURSES[courseId];
              const pct = getCoursePercent(courseId);
              const isMastered = pct === 100;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'course', courseId })}
                  className="w-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
                >
                  <div className="w-full flex items-center justify-between gap-gutter-sm">
                    <span className="font-title text-title-md text-light-on-surface">
                      {course.title}
                    </span>
                    {isMastered ? (
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs rounded-full bg-success-container text-on-success-container px-gutter-md py-gutter-xs"
                      >
                        <span
                          className="material-symbols-outlined text-label-lg"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-label text-label-md">
                          Mastered
                        </span>
                      </span>
                    ) : (
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {pct}%
                      </span>
                    )}
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-surface-enter ${
                        isMastered ? 'bg-success' : 'bg-light-primary'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <BottomNav activeTab="progress" onNavigate={onNavigate} />
    </div>
  );
}
