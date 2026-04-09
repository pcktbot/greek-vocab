import type { DrillWord } from './types';

export function selectWords(lexicon: DrillWord[], count: number): DrillWord[] {
  const shuffled = [...lexicon];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export function checkAnswer(userAnswer: string, word: DrillWord): boolean {
  const user = userAnswer.trim().toLowerCase();
  if (user.length === 0) return false;

  const correct = word.definition.toLowerCase();

  // 1. Exact match
  if (user === correct) return true;

  // 2. User's answer is wholly contained within the correct definition
  if (correct.includes(user)) return true;

  // 3. Every word the user typed appears as a discrete token in the definition
  const userWords = user.split(/\s+/);
  const correctTokens = new Set(correct.split(/[\s,;:()\-]+/).filter(Boolean));
  if (userWords.every(w => correctTokens.has(w))) return true;

  return false;
}
