import { describe, expect, it } from 'vitest';
import { buildInstructionsMarkdown, PROMPT_TEMPLATES } from '../../ai/templates';
import { createSeedVault } from '../../data/seed';
import { gradeQuestion, normalizeShortText } from '../../lib/text';
import type { QuizQuestion } from '../../types/studyvault';
import { extractJsonBlocks, repairLatexEscapes } from '../extractJson';
import { parseLegacyQuizData } from '../legacyQuizData';
import { parseSvlfInput, splitLessonPages, splitMarkdownWithEmbeddedQuizzes } from '../svlf';
import { autoFixSvqfDoc, buildFixPrompt, parseSvqfText } from '../svqf';

describe('extractJson & repairLatexEscapes', () => {
  it('repairs single backslash LaTeX commands inside JSON strings', () => {
    const raw = '{"stem": "Giá trị của $\\frac{1}{2} + \\sqrt{4}$ và \\beta"}';
    const res = repairLatexEscapes(raw);
    expect(res.info.repaired).toBe(true);
    expect(res.info.fixCount).toBeGreaterThanOrEqual(2);
    const parsed = JSON.parse(res.text);
    expect(parsed.stem).toContain('\\frac{1}{2}');
    expect(parsed.stem).toContain('\\sqrt{4}');
  });

  it('extracts multiple fenced JSON blocks', () => {
    const text = `
Lô 1:
\`\`\`json
{"format":"studyvault.quiz","version":1,"sections":[{"key":"p1","title":"P1","questions":[{"n":1,"stem":"Q1","options":["A","B"],"answer":"A"}]}]}
\`\`\`
Lô 2:
\`\`\`json
{"format":"studyvault.quiz","version":1,"sections":[{"key":"p1","title":"P1","questions":[{"n":2,"stem":"Q2","options":["C","D"],"answer":"B"}]}]}
\`\`\`
`;
    const blocks = extractJsonBlocks(text);
    expect(blocks.length).toBe(2);
    expect(blocks[0].error).toBeUndefined();
    expect(blocks[1].error).toBeUndefined();
  });
});

describe('SVQF parser & validator', () => {
  it('merges multiple batches sharing the same section key', () => {
    const text = `
\`\`\`json
{"format":"studyvault.quiz","version":1,"sections":[{"key":"p1","title":"Phần 1","questions":[{"n":1,"stem":"Câu hỏi một","options":["Đáp 1","Đáp 2"],"answer":"A"}]}]}
\`\`\`
\`\`\`json
{"format":"studyvault.quiz","version":1,"sections":[{"key":"p1","title":"Phần 1","questions":[{"n":2,"stem":"Câu hỏi hai","options":["Đáp 3","Đáp 4"],"answer":"B"}]}]}
\`\`\`
`;
    const res = parseSvqfText(text);
    expect(res.errorCount).toBe(0);
    expect(res.doc?.sections.length).toBe(1);
    expect(res.totalQuestions).toBe(2);
  });

  it('detects E_ANSWER_RANGE and E_OPTIONS_COUNT errors', () => {
    const text = JSON.stringify({
      format: 'studyvault.quiz',
      version: 1,
      sections: [
        {
          key: 'p1',
          title: 'P1',
          questions: [
            { n: 1, stem: 'Q1', options: ['Only one'], answer: 'A' },
            { n: 2, stem: 'Q2', options: ['X', 'Y'], answer: 'D' },
          ],
        },
      ],
    });
    const res = parseSvqfText(text);
    expect(res.issues.some((i) => i.code === 'E_OPTIONS_COUNT')).toBe(true);
    expect(res.issues.some((i) => i.code === 'E_ANSWER_RANGE')).toBe(true);
    const fixPrompt = buildFixPrompt(res.issues);
    expect(fixPrompt).toContain('E_OPTIONS_COUNT');
  });

  it('warns and auto-fixes option prefixes, lockOptions, AI artifacts and numeric variants', () => {
    const text = JSON.stringify({
      format: 'studyvault.quiz',
      version: 1,
      sections: [
        {
          key: 'p1',
          title: 'P1',
          questions: [
            {
              n: 1,
              stem: 'Đề có cite [cite: 3] và \\(x^2\\)',
              options: ['A. Ý một', 'B) Ý hai', 'C. Tất cả đều đúng'],
              answer: 'C',
            },
            {
              n: 2,
              type: 'short_text',
              stem: 'Một nửa bằng?',
              answer: ['0,5'],
            },
          ],
        },
      ],
    });
    const parsed = parseSvqfText(text);
    expect(parsed.issues.some((i) => i.code === 'W_PREFIX')).toBe(true);
    expect(parsed.issues.some((i) => i.code === 'W_LOCK_SUGGEST')).toBe(true);
    expect(parsed.issues.some((i) => i.code === 'W_AI_ARTIFACT')).toBe(true);
    expect(parsed.issues.some((i) => i.code === 'W_MATH_DELIM')).toBe(true);
    expect(parsed.issues.some((i) => i.code === 'W_NUMERIC_VARIANT')).toBe(true);

    const { doc, fixedCount } = autoFixSvqfDoc(parsed.doc!);
    expect(fixedCount).toBeGreaterThanOrEqual(5);
    expect(doc.sections[0].questions[0].options?.[0]).toBe('Ý một');
    expect(doc.sections[0].questions[0].lockOptions).toBe(true);
    expect(doc.sections[0].questions[0].stem).not.toContain('[cite: 3]');
    expect(doc.sections[0].questions[0].stem).toContain('$x^2$');
    expect(doc.sections[0].questions[1].answer).toEqual(['0,5', '0.5']);
  });
});

describe('legacy QUIZ_DATA parser', () => {
  it('converts window.QUIZ_DATA safely without eval', () => {
    const legacy = `window.QUIZ_DATA = {
      banks: [
        {
          id: 'p1',
          name: 'Triết học',
          desc: 'Phần 1',
          qs: [
            { n: 1, q: 'Vật chất là gì?', o: ['A1', 'A2', 'A3', 'A4'], a: 2, k: 1 }
          ]
        }
      ]
    };`;
    const res = parseLegacyQuizData(legacy);
    expect(res.error).toBeUndefined();
    expect(res.doc?.sections[0].key).toBe('p1');
    expect(res.doc?.sections[0].questions[0].answer).toBe('C');
    expect(res.doc?.sections[0].questions[0].lockOptions).toBe(true);
  });
});

describe('SVLF parser', () => {
  it('parses front matter, headings, pagebreaks and embedded :::quiz blocks', () => {
    const md = `\`\`\`\`markdown
---
format: studyvault.lesson
version: 2
title: "Bài học thử"
summary: "Tóm tắt ngắn"
tags: [toan, on-thi]
layout: paged
---

## Phần 1

Nội dung

:::quiz
{"type":"single","stem":"1+1=?","options":["1","2"],"answer":"B"}
:::

<!-- pagebreak -->

## Phần 2

### Mục con
\`\`\`\``;
    const res = parseSvlfInput(md);
    expect(res.frontMatter?.title).toBe('Bài học thử');
    expect(res.frontMatter?.layout).toBe('paged');
    expect(res.headings.map((h) => h.slug)).toEqual(['phan-1', 'phan-2', 'muc-con']);
    expect(splitLessonPages(res.body).length).toBe(2);
    const segs = splitMarkdownWithEmbeddedQuizzes(res.body);
    expect(segs.some((s) => s.kind === 'quiz')).toBe(true);
    expect(res.issues.length).toBe(0);
  });
});

describe('AI prompt templates', () => {
  it('renders every template without leftover placeholders and validates examples', () => {
    for (const tpl of PROMPT_TEMPLATES) {
      const rendered = tpl.render();
      expect(rendered.length).toBeGreaterThan(100);
      expect(rendered).not.toMatch(/\{\{[^}]+\}\}/);

      if (tpl.output === 'svqf') {
        const res = parseSvqfText(tpl.example);
        expect(res.errorCount, `Template ${tpl.id} example errors`).toBe(0);
      } else {
        const res = parseSvlfInput(tpl.example);
        expect(res.issues.filter((i) => i.severity === 'error').length, `Template ${tpl.id} example errors`).toBe(0);
      }
    }
    expect(buildInstructionsMarkdown()).toContain('SVQF');
    expect(buildInstructionsMarkdown()).toContain('SVLF');
  });
});

describe('grading & normalization', () => {
  it('normalizes Vietnamese short text', () => {
    expect(normalizeShortText('  Hồ   Chí   Minh  ')).toBe('ho chi minh');
    expect(normalizeShortText('Đáp án\n  số 1')).toBe('dap an so 1');
  });

  it('grades all 4 question types accurately', () => {
    const qSingle: QuizQuestion = { id: '1', n: 1, type: 'single', stem: 'Q', options: [{ id: 'a', md: 'A' }, { id: 'b', md: 'B' }], answer: 'b' };
    expect(gradeQuestion(qSingle, 'b')).toBe('correct');
    expect(gradeQuestion(qSingle, 'a')).toBe('wrong');
    expect(gradeQuestion(qSingle, null)).toBe('skipped');

    const qMulti: QuizQuestion = { id: '2', n: 2, type: 'multiple', stem: 'Q', options: [{ id: 'a', md: 'A' }, { id: 'b', md: 'B' }], answer: ['a', 'b'] };
    expect(gradeQuestion(qMulti, ['b', 'a'])).toBe('correct');
    expect(gradeQuestion(qMulti, ['a'])).toBe('wrong');

    const qTf: QuizQuestion = { id: '3', n: 3, type: 'true_false', stem: 'Q', answer: false };
    expect(gradeQuestion(qTf, false)).toBe('correct');
    expect(gradeQuestion(qTf, true)).toBe('wrong');

    const qShort: QuizQuestion = { id: '4', n: 4, type: 'short_text', stem: 'Q', answer: ['Hồ Chí Minh', 'Nguyễn Ái Quốc'] };
    expect(gradeQuestion(qShort, 'ho chi minh')).toBe('correct');
    expect(gradeQuestion(qShort, 'sai')).toBe('wrong');
    expect(gradeQuestion(qShort, '   ')).toBe('skipped');
  });
});

describe('Seed dataset', () => {
  it('contains Triết học (1,130 deduplicated questions, 54 locked options) and Toán Cao Cấp spaces', () => {
    const vault = createSeedVault();
    expect(vault.spaces.some((s) => s.id === 'space_starter')).toBe(false);
    expect(vault.spaces.map((s) => s.id)).toEqual(['space_triet_gk1', 'space_toan_cc1']);
    const quiz = vault.items.find((i) => i.id === 'item_triet_ngan_hang')?.quiz;
    expect(quiz).toBeDefined();
    expect(quiz!.sections.length).toBe(3);
    const allQs = quiz!.sections.flatMap((s) => s.questions);
    expect(allQs.length).toBe(1130);
    expect(allQs.filter((q) => q.lockOptions).length).toBe(54);
    const toanItems = vault.items.filter((i) => i.spaceId === 'space_toan_cc1');
    expect(toanItems.map((i) => i.id)).toEqual([
      'item_toan_cc1_app',
      'item_toan_cc1_giaotrinh',
      'item_toan_cc1_casio',
    ]);
  });
});
