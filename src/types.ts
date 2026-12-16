export type CourseId =
  | 'hangul'
  | 'greetings'
  | 'numbers'
  | 'travel'
  | 'colors'
  | 'food';

export type CourseCategory = 'hangul' | 'travel';

export interface LessonCard {
  id: string;
  hangul: string;
  roman: string;
  meaning: string;
  tip: string;
  badge?: string;
}

export interface CourseModule {
  id: CourseId;
  title: string;
  shortTitle: string;
  hangulIcon: string;
  category: CourseCategory;
  lessonCount: number;
  initialPercent: number;
  defaultBadge: string;
  upNextHeading: string;
  upNextUnitLabel: string;
  cards: LessonCard[];
}

export interface ListeningDrill {
  id: string;
  promptHangul: string;
  promptRoman: string;
  meaning: string;
  duration: string;
  options: {
    hangul: string;
    roman: string;
  }[];
  correctIndex: number;
  hintOnWrong: string;
}

export interface ReadingPassage {
  id: string;
  contextBadge: string;
  hangul: string;
  roman: string;
  keyWord: string;
  question: string;
  options: string[];
  correctIndex: number;
  correctFeedback: string;
  wrongFeedback: string;
}

export interface SpeakingPhrase {
  id: string;
  badge: string;
  hangul: string;
  roman: string;
  meaning: string;
  tip: string;
  defaultFeedback: string;
  defaultScore: number;
}

export interface QuizQuestion {
  course: string;
  hangul: string;
  roman: string;
  options: string[];
  correct: number;
}

export type AppView =
  | { name: 'home' }
  | { name: 'dashboard' }
  | { name: 'course'; courseId: CourseId }
  | { name: 'listening' }
  | { name: 'reading' }
  | { name: 'speaking' }
  | { name: 'quiz' }
  | { name: 'progress' };

export interface UserProgressState {
  streakDays: number;
  dailyMinutes: number;
  dailyGoalMinutes: number;
  weeklyMinutes: number[]; // M, T, W, T, F, S, S
  baseWordsLearned: number;
  weeklyWordsAdded: number;
  quizzesCompleted: number;
  quizAccuracy: number;
  masteredCardIds: string[];
  completedListeningIds: string[];
  completedReadingIds: string[];
  completedSpeakingIds: string[];
  lastCourseId: CourseId;
}
