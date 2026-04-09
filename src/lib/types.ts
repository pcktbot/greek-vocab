export type DrillWord = {
  strongs: string;
  lemma: string;
  translit: string;
  definition: string;  // cleaned kjv_def — used for answer matching
  fullDef: string;     // strongs_def — shown in summary for context
};

export type DrillResult = {
  word: DrillWord;
  userAnswer: string;
  result: 'correct' | 'incorrect' | 'skipped';
};

export type AppScreen = 'home' | 'drill' | 'summary';

export type Settings = {
  wordCount: number;
};

export type DrillState = {
  words: DrillWord[];
  currentIndex: number;
  results: DrillResult[];
  correct: number;
  incorrect: number;
  skipped: number;
};
