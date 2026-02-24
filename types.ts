export interface Word {
  term: string;
  pronunciation: string;
  definition: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface LessonData {
  words: Word[];
  story: string;
  quiz: QuizQuestion[];
  gradeLevel: string;
}

export interface PlayerScore {
  id: string;
  name: string;
  score: number;
  grade: string;
  avatar: string;
}

export enum AppState {
  HOME = 'HOME',
  LOADING = 'LOADING',
  CARDS = 'CARDS',
  STORY = 'STORY',
  QUIZ = 'QUIZ',
  CELEBRATION = 'CELEBRATION',
  RESULT = 'RESULT',
  LEADERBOARD = 'LEADERBOARD',
  BUDDIES = 'BUDDIES',
  FAVORS = 'FAVORS',
  SETTINGS = 'SETTINGS',
}

// AI Schema Types
export enum SchemaType {
  STRING = 'STRING',
  NUMBER = 'NUMBER',
  INTEGER = 'INTEGER',
  BOOLEAN = 'BOOLEAN',
  ARRAY = 'ARRAY',
  OBJECT = 'OBJECT',
  NULL = 'NULL',
}