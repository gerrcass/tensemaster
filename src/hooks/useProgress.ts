'use client';

import { useState, useEffect } from 'react';
import { UserProgress } from '@/types';

const STORAGE_KEY = 'tense-navigator-progress';

const defaultProgress: UserProgress = {
  totalScore: 0,
  currentStreak: 0,
  bestStreak: 0,
  completedExercises: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch {
        setProgress(defaultProgress);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const addScore = (points: number) => {
    setProgress(prev => ({
      ...prev,
      totalScore: prev.totalScore + points,
    }));
  };

  const incrementStreak = () => {
    setProgress(prev => {
      const newStreak = prev.currentStreak + 1;
      return {
        ...prev,
        currentStreak: newStreak,
        bestStreak: Math.max(newStreak, prev.bestStreak),
      };
    });
  };

  const resetStreak = () => {
    setProgress(prev => ({
      ...prev,
      currentStreak: 0,
    }));
  };

  const markComplete = (exerciseId: string) => {
    setProgress(prev => ({
      ...prev,
      completedExercises: prev.completedExercises.includes(exerciseId)
        ? prev.completedExercises
        : [...prev.completedExercises, exerciseId],
    }));
  };

  return {
    progress,
    addScore,
    incrementStreak,
    resetStreak,
    markComplete,
    isLoaded,
  };
}
