import { describe, expect, it } from 'vitest';
import { computeQuizStats, formatAnswerChoices } from '../text';
import type { QuizQuestion } from '../../types/studyvault';

describe('computeQuizStats', () => {
  it('computes percentages for mixed results', () => {
    expect(computeQuizStats(7, 2, 1)).toEqual({
      total: 10,
      correctPct: 70,
      wrongPct: 20,
      skippedPct: 10,
      answeredTotal: 9,
      answeredCorrectPct: 78,
    });
  });

  it('handles all correct', () => {
    expect(computeQuizStats(5, 0, 0)).toEqual({
      total: 5,
      correctPct: 100,
      wrongPct: 0,
      skippedPct: 0,
      answeredTotal: 5,
      answeredCorrectPct: 100,
    });
  });

  it('handles all wrong', () => {
    expect(computeQuizStats(0, 4, 0)).toEqual({
      total: 4,
      correctPct: 0,
      wrongPct: 100,
      skippedPct: 0,
      answeredTotal: 4,
      answeredCorrectPct: 0,
    });
  });

  it('handles zero total safely', () => {
    expect(computeQuizStats(0, 0, 0)).toEqual({
      total: 0,
      correctPct: 0,
      wrongPct: 0,
      skippedPct: 0,
      answeredTotal: 0,
      answeredCorrectPct: 0,
    });
  });

  it('handles only skipped answers', () => {
    expect(computeQuizStats(0, 0, 3)).toEqual({
      total: 3,
      correctPct: 0,
      wrongPct: 0,
      skippedPct: 100,
      answeredTotal: 0,
      answeredCorrectPct: 0,
    });
  });
});

describe('formatAnswerChoices', () => {
  const singleQ: QuizQuestion = {
    id: 'q1',
    n: 1,
    type: 'single',
    stem: 'Câu hỏi đơn',
    options: [
      { id: 'a', md: 'Đáp án thứ nhất' },
      { id: 'b', md: 'Đáp án thứ hai' },
      { id: 'c', md: 'Đáp án thứ ba' },
    ],
    answer: 'b',
  };

  const multiQ: QuizQuestion = {
    id: 'q2',
    n: 2,
    type: 'multiple',
    stem: 'Câu chọn nhiều',
    options: [
      { id: 'a', md: 'Ý A' },
      { id: 'b', md: 'Ý B' },
      { id: 'c', md: 'Ý C' },
    ],
    answer: ['a', 'c'],
  };

  const tfQ: QuizQuestion = {
    id: 'q3',
    n: 3,
    type: 'true_false',
    stem: 'Câu đúng sai',
    answer: true,
  };

  const shortQ: QuizQuestion = {
    id: 'q4',
    n: 4,
    type: 'short_text',
    stem: 'Câu điền từ',
    answer: ['Vật chất', 'vật chất'],
  };

  it('formats single choice with default option order', () => {
    expect(formatAnswerChoices(singleQ, 'b')).toEqual([{ letter: 'B', text: 'Đáp án thứ hai' }]);
  });

  it('formats single choice respecting shuffled optionOrder', () => {
    expect(formatAnswerChoices(singleQ, 'b', ['c', 'a', 'b'])).toEqual([
      { letter: 'C', text: 'Đáp án thứ hai' },
    ]);
  });

  it('formats multiple choice sorted by displayed order', () => {
    expect(formatAnswerChoices(multiQ, ['c', 'a'], ['c', 'b', 'a'])).toEqual([
      { letter: 'A', text: 'Ý C' },
      { letter: 'C', text: 'Ý A' },
    ]);
  });

  it('formats true/false answers', () => {
    expect(formatAnswerChoices(tfQ, true)).toEqual([{ text: 'Đúng' }]);
    expect(formatAnswerChoices(tfQ, false)).toEqual([{ text: 'Sai' }]);
  });

  it('formats short_text user and correct answers', () => {
    expect(formatAnswerChoices(shortQ, 'Ý thức')).toEqual([{ text: 'Ý thức' }]);
    expect(formatAnswerChoices(shortQ, shortQ.answer)).toEqual([
      { text: 'Vật chất' },
      { text: 'vật chất' },
    ]);
  });

  it('returns empty array when unanswered or skipped', () => {
    expect(formatAnswerChoices(singleQ, null)).toEqual([]);
    expect(formatAnswerChoices(singleQ, undefined)).toEqual([]);
    expect(formatAnswerChoices(multiQ, [])).toEqual([]);
    expect(formatAnswerChoices(shortQ, '   ')).toEqual([]);
  });
});
