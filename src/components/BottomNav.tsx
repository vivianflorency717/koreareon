import type { AppView } from '../types';

interface BottomNavProps {
  activeTab: 'courses' | 'listening' | 'reading' | 'quiz' | 'progress';
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: {
  id: BottomNavProps['activeTab'];
  label: string;
  icon: string;
  view: AppView;
}[] = [
  { id: 'courses', label: 'Courses', icon: 'menu_book', view: { name: 'home' } },
  {
    id: 'listening',
    label: 'Listening',
    icon: 'headphones',
    view: { name: 'listening' },
  },
  {
    id: 'reading',
    label: 'Reading',
    icon: 'auto_stories',
    view: { name: 'reading' },
  },
  { id: 'quiz', label: 'Quiz', icon: 'quiz', view: { name: 'quiz' } },
  {
    id: 'progress',
    label: 'Progress',
    icon: 'bar_chart',
    view: { name: 'progress' },
  },
];

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm py-gutter-sm"
    >
      <div role="tablist" aria-label="App navigation" className="grid grid-cols-5">
        {NAV_ITEMS.map((item) => {
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onNavigate(item.view)}
              className={`flex flex-col items-center gap-gutter-xs py-gutter-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer ${
                isSelected
                  ? 'text-light-on-surface'
                  : 'text-light-outline hover:text-light-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-lg ${
                  isSelected ? 'icon-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-md whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
