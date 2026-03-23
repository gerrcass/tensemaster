export interface IrregularVerb {
  base: string;
  past: string;
  pastParticiple: string;
}

export type TenseType = 
  | 'simple-present'
  | 'present-continuous'
  | 'present-perfect'
  | 'present-perfect-continuous'
  | 'simple-past'
  | 'past-continuous'
  | 'past-perfect'
  | 'past-perfect-continuous'
  | 'simple-future'
  | 'future-continuous'
  | 'future-perfect'
  | 'future-perfect-continuous';

export interface TimeTrigger {
  word: string;
  tense: TenseType;
}

export interface ContrastiveQuestion {
  id: string;
  sentence: string;
  timeTrigger: string;
  correctTense: TenseType;
  options: TenseType[];
  explanation: string;
}

export interface StoryBlank {
  id: string;
  hint: string;
  correctAnswer: string;
  verb: string;
  tense: TenseType;
}

export interface Story {
  id: string;
  title: string;
  description: string;
  blanks: StoryBlank[];
}

export interface ContextualQuestion {
  id: string;
  scenario: string;
  sentence: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export interface UserProgress {
  totalScore: number;
  currentStreak: number;
  bestStreak: number;
  completedExercises: string[];
}
