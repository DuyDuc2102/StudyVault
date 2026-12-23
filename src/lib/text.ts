import type { QuizQuestion, UserAnswer } from '../types/studyvault';

/** Remove Vietnamese diacritics and normalize spaces for search / comparison. */
export function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Strict short-text normalization matching StudyVault grading rules. */
export function normalizeShortText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[\u0000-\u001f\u007f-\u009f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugify(input: string): string {
  const base = normalizeText(input)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'item';
}

export function randomId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export const OPTION_LETTERS = 'ABCDEFGHIJ';

export function indexToLetter(idx: number): string {
  return OPTION_LETTERS[idx] ?? String(idx + 1);
}

export function letterToIndex(letter: string): number {
  return OPTION_LETTERS.indexOf(letter.trim().toUpperCase());
}

export function isAnswered(answer: UserAnswer | undefined): boolean {
  if (answer === null || answer === undefined) return false;
  if (typeof answer === 'boolean') return true;
  if (typeof answer === 'string') return answer.trim().length > 0;
  if (Array.isArray(answer)) return answer.length > 0;
  return false;
}

export function gradeQuestion(question: QuizQuestion, userAnswer: UserAnswer | undefined): 'correct' | 'wrong' | 'skipped' {
  if (!isAnswered(userAnswer)) return 'skipped';

  switch (question.type) {
    case 'single': {
      return userAnswer === question.answer ? 'correct' : 'wrong';
    }
    case 'true_false': {
      return Boolean(userAnswer) === Boolean(question.answer) ? 'correct' : 'wrong';
    }
    case 'multiple': {
      if (!Array.isArray(userAnswer) || !Array.isArray(question.answer)) return 'wrong';
      const u = [...new Set(userAnswer)].sort();
      const a = [...new Set(question.answer)].sort();
      if (u.length !== a.length) return 'wrong';
      return u.every((val, i) => val === a[i]) ? 'correct' : 'wrong';
    }
    case 'short_text': {
      if (typeof userAnswer !== 'string' || !Array.isArray(question.answer)) return 'wrong';
      const normUser = normalizeShortText(userAnswer);
      if (!normUser) return 'skipped';
      return question.answer.some((acc) => normalizeShortText(acc) === normUser) ? 'correct' : 'wrong';
    }
    default:
      return 'wrong';
  }
}

export function formatCorrectAnswer(question: QuizQuestion): string {
  if (question.type === 'true_false') {
    return question.answer ? 'Đúng' : 'Sai';
  }
  if (question.type === 'short_text') {
    return Array.isArray(question.answer) ? question.answer.join(' / ') : String(question.answer);
  }
  if (question.type === 'single' && question.options) {
    const idx = question.options.findIndex((o) => o.id === question.answer);
    return idx >= 0 ? indexToLetter(idx) : String(question.answer);
  }
  if (question.type === 'multiple' && question.options && Array.isArray(question.answer)) {
    return question.answer
      .map((id) => {
        const idx = question.options!.findIndex((o) => o.id === id);
        return idx >= 0 ? indexToLetter(idx) : id;
      })
      .sort()
      .join(', ');
  }
  return String(question.answer ?? '');
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(rem)}` : `${pad(m)}:${pad(rem)}`;
}
