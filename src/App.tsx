/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { useProgressStore } from './hooks/useProgressStore';
import type { AppView } from './types';
import { CourseLessonView } from './views/CourseLessonView';
import { HomeCourseDashboard } from './views/HomeCourseDashboard';
import { LearningDashboard } from './views/LearningDashboard';
import { ListeningPracticeView } from './views/ListeningPracticeView';
import { ProgressTrackerView } from './views/ProgressTrackerView';
import { QuizFlowView } from './views/QuizFlowView';
import { ReadingPracticeView } from './views/ReadingPracticeView';
import { SpeakingPracticeView } from './views/SpeakingPracticeView';

export default function App() {
  const [view, setView] = useState<AppView>({ name: 'home' });
  const {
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
  } = useProgressStore();

  const navigate = useCallback(
    (nextView: AppView) => {
      if (nextView.name === 'course') {
        setLastCourse(nextView.courseId);
      }
      setView(nextView);
    },
    [setLastCourse]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  if (view.name === 'dashboard') {
    return (
      <LearningDashboard
        streakDays={progress.streakDays}
        dailyMinutes={progress.dailyMinutes}
        dailyGoalMinutes={progress.dailyGoalMinutes}
        wordsLearned={wordsLearned}
        quizAccuracy={progress.quizAccuracy}
        completedListeningCount={progress.completedListeningIds.length}
        completedSpeakingCount={progress.completedSpeakingIds.length}
        completedReadingCount={progress.completedReadingIds.length}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'course') {
    return (
      <CourseLessonView
        courseId={view.courseId}
        masteredCardIds={progress.masteredCardIds}
        onToggleMastered={toggleMasteredCard}
        onCardAdvance={() => addStudyMinutes(1)}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'listening') {
    return (
      <ListeningPracticeView
        onCompleteDrill={markListeningCompleted}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'reading') {
    return (
      <ReadingPracticeView
        onCompletePassage={markReadingCompleted}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'speaking') {
    return (
      <SpeakingPracticeView
        onCompletePhrase={markSpeakingCompleted}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'quiz') {
    return (
      <QuizFlowView
        onQuizComplete={recordQuizCompletion}
        onNavigate={navigate}
      />
    );
  }

  if (view.name === 'progress') {
    return (
      <ProgressTrackerView
        streakDays={progress.streakDays}
        dailyMinutes={progress.dailyMinutes}
        dailyGoalMinutes={progress.dailyGoalMinutes}
        weeklyMinutes={progress.weeklyMinutes}
        totalWeeklyMinutes={totalWeeklyMinutes}
        wordsLearned={wordsLearned}
        weeklyWordsAdded={weeklyWordsAdded}
        quizAccuracy={progress.quizAccuracy}
        quizzesCompleted={progress.quizzesCompleted}
        getCoursePercent={getCoursePercent}
        onNavigate={navigate}
      />
    );
  }

  return (
    <HomeCourseDashboard
      streakDays={progress.streakDays}
      dailyMinutes={progress.dailyMinutes}
      dailyGoalMinutes={progress.dailyGoalMinutes}
      getCoursePercent={getCoursePercent}
      onNavigate={navigate}
    />
  );
}
