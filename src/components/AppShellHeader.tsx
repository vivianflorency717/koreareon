import type { AppView } from '../types';

interface AppShellHeaderProps {
  streakDays: number;
  dailyMinutes: number;
  dailyGoalMinutes: number;
  currentView: AppView['name'];
  onNavigate: (view: AppView) => void;
}

export function AppShellHeader({
  streakDays,
  dailyMinutes,
  dailyGoalMinutes,
  currentView,
  onNavigate,
}: AppShellHeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-md">
      <button
        type="button"
        onClick={() =>
          onNavigate(
            currentView === 'dashboard'
              ? { name: 'home' }
              : { name: 'dashboard' }
          )
        }
        aria-label={
          currentView === 'dashboard'
            ? 'Go to Course Dashboard'
            : 'Open Learning Dashboard'
        }
        className="flex items-center gap-gutter-sm rounded-full pr-gutter-sm transition-opacity duration-state-change hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
      >
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-hangul text-title-md">
          V
        </span>
        <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
          Vivian
        </span>
      </button>

      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'progress' })}
          aria-label={`Study streak: ${streakDays} days. View progress`}
          className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
        >
          <span
            className="material-symbols-outlined icon-filled text-label-lg"
            aria-hidden="true"
          >
            local_fire_department
          </span>
          <span className="font-label text-label-md tabular-nums whitespace-nowrap">
            {streakDays}d
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'dashboard' })}
          aria-label={`Daily goal: ${dailyMinutes} of ${dailyGoalMinutes} minutes. Open practice dashboard`}
          className="inline-flex items-center rounded-full bg-light-surface-variant text-light-on-surface-variant px-gutter-md py-gutter-xs transition-colors duration-state-change hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
        >
          <span className="font-label text-label-md tabular-nums whitespace-nowrap">
            {dailyMinutes}/{dailyGoalMinutes}m
          </span>
        </button>
      </div>
    </header>
  );
}
