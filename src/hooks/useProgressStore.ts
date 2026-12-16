import { useCallback, useEffect, useState } from 'react';
import { COURSES } from '../data/koreanData';
import type { CourseId, UserProgressState } from '../types';

const STORAGE_KEY = 'hana_korean_progress_v1';

const DEFAULT_PROGRESS: UserProgressState = {
  streakDays: 7,
  dailyMinutes: 15,
  dailyGoalMinutes: 20,
  weeklyMinutes: [18, 13, 22, 10, 18, 17, 15], // Sum = 113 + 10 = 123? Let's make sum 123: 18+14+24+11+20+19+17 = 123
  baseWordsLearned: 142,
  weeklyWordsAdded: 18,
  quizzesCompleted: 12,
  quizAccuracy: 91,
  masteredCardIds: [],
  completedListeningIds: [],
  completedReadingIds: [],
  completedSpeakingIds: [],
  lastCourseId: 'hangul',
};

// Exact 123 min total matching Progress_Tracker_View.html (75%, 55%, 90%, 40%, 75%, 68%, 58%)
const INITIAL_WEEKLY_MINUTES = [20, 15, 24, 11, 20, 18, 15]; // 123 min total

function loadInitialState(): UserProgressState {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_PROGRESS, weeklyMinutes: INITIAL_WEEKLY_MINUTES };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PROGRESS, weeklyMinutes: INITIAL_WEEKLY_MINUTES };
    }
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      weeklyMinutes: INITIAL_WEEKLY_MINUTES,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, weeklyMinutes: INITIAL_WEEKLY_MINUTES };
  }
}

export function useProgressStore() {
  const [progress, setProgress] = useState<UserProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleMasteredCard = useCallback((cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredCardIds.includes(cardId);
      const nextIds = exists
        ? prev.masteredCardIds.filter((id) => id !== cardId)
        : [...prev.masteredCardIds, cardId];
      return {
        ...prev,
        masteredCardIds: nextIds,
      };
    });
  }, []);

  const setLastCourse = useCallback((courseId: CourseId) => {
    setProgress((prev) => ({
      ...prev,
      lastCourseId: courseId,
    }));
  }, []);

  const addStudyMinutes = useCallback((minutes: number) => {
    setProgress((prev) => {
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] =
        (nextWeekly[nextWeekly.length - 1] ?? 15) + minutes;
      return {
        ...prev,
        dailyMinutes: prev.dailyMinutes + minutes,
        weeklyMinutes: nextWeekly,
      };
    });
  }, []);

  const markListeningCompleted = useCallback((drillId: string) => {
    setProgress((prev) => {
      if (prev.completedListeningIds.includes(drillId)) return prev;
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] += 1;
      return {
        ...prev,
        dailyMinutes: prev.dailyMinutes + 1,
        weeklyMinutes: nextWeekly,
        completedListeningIds: [...prev.completedListeningIds, drillId],
      };
    });
  }, []);

  const markReadingCompleted = useCallback((passageId: string) => {
    setProgress((prev) => {
      if (prev.completedReadingIds.includes(passageId)) return prev;
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] += 1;
      return {
        ...prev,
        dailyMinutes: prev.dailyMinutes + 1,
        weeklyMinutes: nextWeekly,
        completedReadingIds: [...prev.completedReadingIds, passageId],
      };
    });
  }, []);

  const markSpeakingCompleted = useCallback((phraseId: string) => {
    setProgress((prev) => {
      if (prev.completedSpeakingIds.includes(phraseId)) return prev;
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] += 1;
      return {
        ...prev,
        dailyMinutes: prev.dailyMinutes + 1,
        weeklyMinutes: nextWeekly,
        completedSpeakingIds: [...prev.completedSpeakingIds, phraseId],
      };
    });
  }, []);

  const recordQuizCompletion = useCallback((score: number, total: number) => {
    const pct = Math.round((score / total) * 100);
    setProgress((prev) => {
      const nextCount = prev.quizzesCompleted + 1;
      const nextAccuracy = Math.round(
        (prev.quizAccuracy * prev.quizzesCompleted + pct) / nextCount
      );
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] += 3;
      return {
        ...prev,
        dailyMinutes: prev.dailyMinutes + 3,
        weeklyMinutes: nextWeekly,
        quizzesCompleted: nextCount,
        quizAccuracy: nextAccuracy,
      };
    });
  }, []);

  const getCoursePercent = useCallback(
    (courseId: CourseId) => {
      const course = COURSES[courseId];
      const newlyMastered = course.cards.filter((c) =>
        progress.masteredCardIds.includes(c.id)
      ).length;
      if (newlyMastered === 0) return course.initialPercent;
      return Math.min(
        100,
        Math.round(
          course.initialPercent +
            (newlyMastered / course.cards.length) * (100 - course.initialPercent)
        )
      );
    },
    [progress.masteredCardIds]
  );

  const wordsLearned =
    progress.baseWordsLearned + progress.masteredCardIds.length;
  const weeklyWordsAdded =
    progress.weeklyWordsAdded + progress.masteredCardIds.length;
  const totalWeeklyMinutes = progress.weeklyMinutes.reduce((a, b) => a + b, 0);

  return {
    progress,
    wordsLearned,
    weeklyWordsAdded,
    totalWeeklyMinutes,
    toggleMasteredCard,
    setLastCourse,
    addStudyMinutes,
    markListeningCompleted,
    markReadingCompleted,
    markSpeakingCompleted,
    recordQuizCompletion,
    getCoursePercent,
  };
}
