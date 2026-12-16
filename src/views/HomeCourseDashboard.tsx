import { useState } from 'react';
import { AppShellHeader } from '../components/AppShellHeader';
import { BottomNav } from '../components/BottomNav';
import { COURSE_ORDER, COURSES } from '../data/koreanData';
import type { AppView, CourseId } from '../types';

interface HomeCourseDashboardProps {
  streakDays: number;
  dailyMinutes: number;
  dailyGoalMinutes: number;
  getCoursePercent: (courseId: CourseId) => number;
  onNavigate: (view: AppView) => void;
}

type FilterCategory = 'all' | 'hangul' | 'travel';

export function HomeCourseDashboard({
  streakDays,
  dailyMinutes,
  dailyGoalMinutes,
  getCoursePercent,
  onNavigate,
}: HomeCourseDashboardProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const hangulPercent = getCoursePercent('hangul');
  const visibleCourseIds = COURSE_ORDER.filter((id) => {
    if (filter === 'all') return true;
    return COURSES[id].category === filter;
  });

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-light-surface">
      <AppShellHeader
        streakDays={streakDays}
        dailyMinutes={dailyMinutes}
        dailyGoalMinutes={dailyGoalMinutes}
        currentView="home"
        onNavigate={onNavigate}
      />

      <main className="flex-1 px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        {/* Greeting & Filter Pills */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              Learn Korean, step by step
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Pick up where you left off or explore travel phrases.
            </p>
          </div>

          <div className="flex items-center justify-between gap-gutter-sm">
            <div
              role="tablist"
              aria-label="Course filters"
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low p-gutter-xs border border-light-outline-variant"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'hangul', label: 'Hangul' },
                  { id: 'travel', label: 'Travel' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-gutter-lg py-gutter-xs transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-label text-label-md">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ name: 'dashboard' })}
              className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs text-light-outline hover:text-light-on-surface hover:bg-light-surface-variant transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-md">Practice Hub</span>
              <span
                className="material-symbols-outlined text-label-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        {/* Hero Active Course Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <header className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Unit 1 • Hangul Basics
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Consonants &amp; Vowels
              </h2>
            </div>
            <span className="font-hangul text-hangul-md text-light-on-surface shrink-0">
              ㄱㄴㄷ
            </span>
          </header>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Master 14 basic Korean consonants with native audio examples.
            </p>
            <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                style={{ width: `${hangulPercent}%` }}
              />
            </div>
          </div>

          <footer className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              {hangulPercent}% complete
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'course', courseId: 'hangul' })}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Resume Hangul</span>
            </button>
          </footer>
        </article>

        {/* Course Modules Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Courses
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              {visibleCourseIds.length} modules
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md items-stretch">
            {visibleCourseIds.map((courseId) => {
              const course = COURSES[courseId];
              const pct = getCoursePercent(courseId);
              const isDone = pct === 100;
              const isNew = pct === 0;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'course', courseId: course.id })
                  }
                  className="h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
                >
                  <header className="w-full flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-variant font-hangul text-title-md text-light-on-surface">
                      {course.hangulIcon}
                    </span>
                    <span
                      className={`font-label text-label-md tabular-nums ${
                        isDone
                          ? 'text-success'
                          : isNew
                            ? 'text-light-outline'
                            : 'text-light-on-surface'
                      }`}
                    >
                      {isNew ? 'New' : `${pct}%`}
                    </span>
                  </header>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {course.shortTitle}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {course.lessonCount} lessons
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <BottomNav activeTab="courses" onNavigate={onNavigate} />
    </div>
  );
}
