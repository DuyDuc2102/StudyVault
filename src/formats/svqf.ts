import { z } from 'zod';
import { extractJsonBlocks } from './extractJson';
import { indexToLetter, letterToIndex, normalizeShortText, normalizeText, randomId, slugify } from '../lib/text';
import type { QuizData, QuizQuestion, QuizSection } from '../types/studyvault';

export const SVQF_VERSION = 1 as const;
export const SVQF_MAX_QUESTIONS = 2000;
export const SVQF_MAX_STEM_LEN = 5000;

export const svqfQuestionSchema = z.object({
  n: z.number().int().min(1).optional(),
  type: z.enum(['single', 'multiple', 'true_false', 'short_text']).optional().default('single'),
  stem: z.string().min(1).max(SVQF_MAX_STEM_LEN),
  options: z.array(z.string()).optional(),
  answer: z.union([z.string(), z.array(z.string()), z.boolean()]),
  explanation: z.string().optional(),
  lockOptions: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  source: z.string().optional(),
  confidence: z.enum(['high', 'low']).optional(),
  note: z.string().optional(),
});

export const svqfSectionSchema = z.object({
  key: z.string().regex(/^[a-z0-9_-]{1,32}$/).optional(),
  title: z.string().min(1),
  description: z.string().optional(),
  questions: z.array(svqfQuestionSchema).min(1),
});

export const svqfDocSchema = z.object({
  format: z.literal('studyvault.quiz'),
  version: z.literal(1),
  title: z.string().optional(),
  language: z.string().optional().default('vi'),
  sections: z.array(svqfSectionSchema).min(1),
});

export type SvqfQuestion = z.infer<typeof svqfQuestionSchema>;
export type SvqfSection = z.infer<typeof svqfSectionSchema>;
export type SvqfDoc = z.infer<typeof svqfDocSchema>;

export type SvqfIssueCode =
  | 'E_JSON'
  | 'E_FORMAT'
  | 'E_REQUIRED'
  | 'E_OPTIONS_COUNT'
  | 'E_ANSWER_RANGE'
  | 'E_ANSWER_TYPE'
  | 'E_EMPTY'
  | 'E_LIMIT'
  | 'W_DUP_STEM'
  | 'W_DUP_OPTION'
  | 'W_NUMBER_GAP'
  | 'W_PREFIX'
  | 'W_LOW_CONFIDENCE'
  | 'W_LOCK_SUGGEST'
  | 'W_ANSWER_SKEW'
  | 'W_LATEX_ESCAPE'
  | 'W_MATH_DELIM'
  | 'W_AI_ARTIFACT'
  | 'W_NUMERIC_VARIANT';

export interface SvqfIssue {
  severity: 'error' | 'warning';
  code: SvqfIssueCode;
  path: string;
  sectionKey?: string;
  questionIndex?: number;
  questionNumber?: number;
  message: string;
}

export interface SvqfParseResult {
  doc: SvqfDoc | null;
  issues: SvqfIssue[];
  errorCount: number;
  warningCount: number;
  totalQuestions: number;
}

const PREFIX_RE = /^\s*[A-Ja-j]\s*[.):/]\s+/;
const LOCK_HINT_RE = /(tất cả|tat ca|cả\s+[a-d]|ca\s+[a-d]|không có đáp án|khong co dap an|all of the above|none of the above|both a and b)/i;
const AI_ARTIFACT_RE = /(【[^】]*】|\[cite:\s*\d+\]|:contentReference\[oaicite:[^\]]*\])/g;

function normalizeSectionKey(sec: { key?: string; title: string }): string {
  if (sec.key) return sec.key;
  const s = slugify(sec.title).replace(/-/g, '_').slice(0, 32);
  return s || 'section';
}

export function mergeSvqfDocs(docs: SvqfDoc[]): SvqfDoc {
  const first = docs[0];
  const sectionMap = new Map<string, SvqfSection>();
  for (const doc of docs) {
    for (const sec of doc.sections) {
      const key = normalizeSectionKey(sec);
      const existing = sectionMap.get(key);
      if (existing) {
        existing.questions = [...existing.questions, ...sec.questions];
      } else {
        sectionMap.set(key, {
          ...sec,
          key,
          questions: [...sec.questions],
        });
      }
    }
  }
  return {
    format: 'studyvault.quiz',
    version: 1,
    title: first.title,
    language: first.language ?? 'vi',
    sections: [...sectionMap.values()],
  };
}

export function validateSvqfDoc(doc: SvqfDoc, existingStems: Set<string> = new Set()): SvqfIssue[] {
  const issues: SvqfIssue[] = [];
  const seenStems = new Set<string>(existingStems);
  let totalQuestions = 0;

  doc.sections.forEach((sec, sIdx) => {
    const secKey = normalizeSectionKey(sec);
    const letterCounts: Record<string, number> = {};
    let singleCount = 0;
    const seenNumbers = new Set<number>();

    sec.questions.forEach((q, qIdx) => {
      totalQuestions += 1;
      const qNum = q.n ?? qIdx + 1;
      const label = `${sec.title} · Câu ${qNum}`;

      if (!q.stem.trim()) {
        issues.push({
          severity: 'error',
          code: 'E_EMPTY',
          path: `sections[${sIdx}].questions[${qIdx}].stem`,
          sectionKey: secKey,
          questionIndex: qIdx,
          questionNumber: qNum,
          message: `${label}: Đề câu hỏi bị rỗng.`,
        });
      }

      if (q.stem.length > SVQF_MAX_STEM_LEN) {
        issues.push({
          severity: 'error',
          code: 'E_LIMIT',
          path: `sections[${sIdx}].questions[${qIdx}].stem`,
          sectionKey: secKey,
          questionIndex: qIdx,
          questionNumber: qNum,
          message: `${label}: Đề vượt quá ${SVQF_MAX_STEM_LEN} ký tự.`,
        });
      }

      if (q.n !== undefined) {
        if (seenNumbers.has(q.n)) {
          issues.push({
            severity: 'warning',
            code: 'W_NUMBER_GAP',
            path: `sections[${sIdx}].questions[${qIdx}].n`,
            sectionKey: secKey,
            questionIndex: qIdx,
            questionNumber: qNum,
            message: `${label}: Trùng số thứ tự n=${q.n} trong phần "${sec.title}".`,
          });
        }
        seenNumbers.add(q.n);
      }

      const normStem = normalizeText(q.stem);
      if (normStem) {
        if (seenStems.has(normStem)) {
          issues.push({
            severity: 'warning',
            code: 'W_DUP_STEM',
            path: `sections[${sIdx}].questions[${qIdx}].stem`,
            sectionKey: secKey,
            questionIndex: qIdx,
            questionNumber: qNum,
            message: `${label}: Đề bị trùng với một câu khác.`,
          });
        } else {
          seenStems.add(normStem);
        }
      }

      if (q.confidence === 'low') {
        issues.push({
          severity: 'warning',
          code: 'W_LOW_CONFIDENCE',
          path: `sections[${sIdx}].questions[${qIdx}].confidence`,
          sectionKey: secKey,
          questionIndex: qIdx,
          questionNumber: qNum,
          message: `${label}: AI đánh dấu chưa chắc chắn${q.note ? ` (${q.note})` : ''}.`,
        });
      }

      if (AI_ARTIFACT_RE.test(q.stem) || (q.explanation && AI_ARTIFACT_RE.test(q.explanation))) {
        AI_ARTIFACT_RE.lastIndex = 0;
        issues.push({
          severity: 'warning',
          code: 'W_AI_ARTIFACT',
          path: `sections[${sIdx}].questions[${qIdx}]`,
          sectionKey: secKey,
          questionIndex: qIdx,
          questionNumber: qNum,
          message: `${label}: Có ký tự trích dẫn thừa của AI (có thể Sửa tự động).`,
        });
      }

      if (/\\\(|\\\[/.test(q.stem) || (q.explanation && /\\\(|\\\[/.test(q.explanation))) {
        issues.push({
          severity: 'warning',
          code: 'W_MATH_DELIM',
          path: `sections[${sIdx}].questions[${qIdx}]`,
          sectionKey: secKey,
          questionIndex: qIdx,
          questionNumber: qNum,
          message: `${label}: Nên dùng $...$ / $$...$$ thay cho \\( \\) / \\[ \\].`,
        });
      }

      const type = q.type ?? 'single';

      if (type === 'single' || type === 'multiple') {
        const opts = q.options ?? [];
        if (opts.length < 2 || opts.length > 10) {
          issues.push({
            severity: 'error',
            code: 'E_OPTIONS_COUNT',
            path: `sections[${sIdx}].questions[${qIdx}].options`,
            sectionKey: secKey,
            questionIndex: qIdx,
            questionNumber: qNum,
            message: `${label}: Số phương án (${opts.length}) phải từ 2 đến 10.`,
          });
        }

        const seenOpt = new Set<string>();
        opts.forEach((opt, oIdx) => {
          if (!opt.trim()) {
            issues.push({
              severity: 'error',
              code: 'E_EMPTY',
              path: `sections[${sIdx}].questions[${qIdx}].options[${oIdx}]`,
              sectionKey: secKey,
              questionIndex: qIdx,
              questionNumber: qNum,
              message: `${label}: Phương án ${indexToLetter(oIdx)} bị rỗng.`,
            });
          }
          if (PREFIX_RE.test(opt)) {
            issues.push({
              severity: 'warning',
              code: 'W_PREFIX',
              path: `sections[${sIdx}].questions[${qIdx}].options[${oIdx}]`,
              sectionKey: secKey,
              questionIndex: qIdx,
              questionNumber: qNum,
              message: `${label}: Phương án ${indexToLetter(oIdx)} còn tiền tố "A.", "B)"…`,
            });
          }
          const normOpt = normalizeText(opt);
          if (normOpt) {
            if (seenOpt.has(normOpt)) {
              issues.push({
                severity: 'warning',
                code: 'W_DUP_OPTION',
                path: `sections[${sIdx}].questions[${qIdx}].options[${oIdx}]`,
                sectionKey: secKey,
                questionIndex: qIdx,
                questionNumber: qNum,
                message: `${label}: Hai phương án giống hệt nhau.`,
              });
            }
            seenOpt.add(normOpt);
          }
          if (!q.lockOptions && LOCK_HINT_RE.test(opt)) {
            issues.push({
              severity: 'warning',
              code: 'W_LOCK_SUGGEST',
              path: `sections[${sIdx}].questions[${qIdx}].lockOptions`,
              sectionKey: secKey,
              questionIndex: qIdx,
              questionNumber: qNum,
              message: `${label}: Nên bật lockOptions vì có "${opt.slice(0, 40)}".`,
            });
          }
        });

        if (type === 'single') {
          if (typeof q.answer !== 'string') {
            issues.push({
              severity: 'error',
              code: 'E_ANSWER_TYPE',
              path: `sections[${sIdx}].questions[${qIdx}].answer`,
              sectionKey: secKey,
              questionIndex: qIdx,
              questionNumber: qNum,
              message: `${label}: Câu "single" yêu cầu answer là một chữ cái (VD: "B").`,
            });
          } else {
            const idx = letterToIndex(q.answer);
            if (idx < 0 || idx >= opts.length) {
              issues.push({
                severity: 'error',
                code: 'E_ANSWER_RANGE',
                path: `sections[${sIdx}].questions[${qIdx}].answer`,
                sectionKey: secKey,
                questionIndex: qIdx,
                questionNumber: qNum,
                message: `${label}: Đáp án "${q.answer}" vượt ngoài phạm vi ${opts.length} phương án.`,
              });
            } else {
              const letter = indexToLetter(idx);
              letterCounts[letter] = (letterCounts[letter] ?? 0) + 1;
              singleCount += 1;
            }
          }
        } else {
          if (!Array.isArray(q.answer) || q.answer.length === 0) {
            issues.push({
              severity: 'error',
              code: 'E_ANSWER_TYPE',
              path: `sections[${sIdx}].questions[${qIdx}].answer`,
              sectionKey: secKey,
              questionIndex: qIdx,
              questionNumber: qNum,
              message: `${label}: Câu "multiple" yêu cầu answer là mảng chữ cái (VD: ["A", "C"]).`,
            });
          } else {
            for (const letter of q.answer) {
              const idx = letterToIndex(letter);
              if (idx < 0 || idx >= opts.length) {
                issues.push({
                  severity: 'error',
                  code: 'E_ANSWER_RANGE',
                  path: `sections[${sIdx}].questions[${qIdx}].answer`,
                  sectionKey: secKey,
                  questionIndex: qIdx,
                  questionNumber: qNum,
                  message: `${label}: Đáp án "${letter}" vượt ngoài phạm vi ${opts.length} phương án.`,
                });
              }
            }
          }
        }
      } else if (type === 'true_false') {
        if (typeof q.answer !== 'boolean') {
          issues.push({
            severity: 'error',
            code: 'E_ANSWER_TYPE',
            path: `sections[${sIdx}].questions[${qIdx}].answer`,
            sectionKey: secKey,
            questionIndex: qIdx,
            questionNumber: qNum,
            message: `${label}: Câu "true_false" yêu cầu answer là true hoặc false.`,
          });
        }
      } else if (type === 'short_text') {
        if (!Array.isArray(q.answer) || q.answer.length === 0) {
          issues.push({
            severity: 'error',
            code: 'E_ANSWER_TYPE',
            path: `sections[${sIdx}].questions[${qIdx}].answer`,
            sectionKey: secKey,
            questionIndex: qIdx,
            questionNumber: qNum,
            message: `${label}: Câu "short_text" yêu cầu answer là mảng các đáp án chấp nhận.`,
          });
        } else {
          for (const acc of q.answer) {
            if (!normalizeShortText(acc)) {
              issues.push({
                severity: 'error',
                code: 'E_EMPTY',
                path: `sections[${sIdx}].questions[${qIdx}].answer`,
                sectionKey: secKey,
                questionIndex: qIdx,
                questionNumber: qNum,
                message: `${label}: Đáp án ngắn "${acc}" sau chuẩn hoá bị rỗng.`,
              });
            }
            // Check numeric comma/dot variant
            const m = /^(-?\d+)([.,])(\d+)$/.exec(acc.trim());
            if (m && !(m[3].length === 3 && m[1] !== '0' && m[1] !== '-0')) {
              const alt = `${m[1]}${m[2] === ',' ? '.' : ','}${m[3]}`;
              if (!q.answer.some((x) => x.trim() === alt)) {
                issues.push({
                  severity: 'warning',
                  code: 'W_NUMERIC_VARIANT',
                  path: `sections[${sIdx}].questions[${qIdx}].answer`,
                  sectionKey: secKey,
                  questionIndex: qIdx,
                  questionNumber: qNum,
                  message: `${label}: Đáp án số "${acc}" nên kèm thêm "${alt}".`,
                });
              }
            }
          }
        }
      }
    });

    if (singleCount >= 10) {
      for (const [letter, count] of Object.entries(letterCounts)) {
        if (count / singleCount > 0.6) {
          issues.push({
            severity: 'warning',
            code: 'W_ANSWER_SKEW',
            path: `sections[${sIdx}]`,
            sectionKey: secKey,
            message: `Phần "${sec.title}": Đáp án ${letter} chiếm ${Math.round((count / singleCount) * 100)}% (dấu hiệu lệch đáp án).`,
          });
        }
      }
    }
  });

  if (totalQuestions > SVQF_MAX_QUESTIONS) {
    issues.push({
      severity: 'error',
      code: 'E_LIMIT',
      path: 'sections',
      message: `Tổng số câu (${totalQuestions}) vượt quá giới hạn ${SVQF_MAX_QUESTIONS} câu mỗi lần nhập.`,
    });
  }

  return issues;
}

export function parseSvqfText(text: string, existingStems?: Set<string>): SvqfParseResult {
  const blocks = extractJsonBlocks(text);
  if (blocks.length === 0) {
    return {
      doc: null,
      issues: [{ severity: 'error', code: 'E_JSON', path: '', message: 'Chưa có nội dung JSON để kiểm tra.' }],
      errorCount: 1,
      warningCount: 0,
      totalQuestions: 0,
    };
  }

  const validDocs: SvqfDoc[] = [];
  const issues: SvqfIssue[] = [];

  blocks.forEach((block, idx) => {
    if (block.error) {
      issues.push({
        severity: 'error',
        code: 'E_JSON',
        path: `batch[${idx}]`,
        message: `Lô ${idx + 1}: Không đọc được JSON (${block.error}).`,
      });
      return;
    }

    if (block.repair.repaired) {
      issues.push({
        severity: 'warning',
        code: 'W_LATEX_ESCAPE',
        path: `batch[${idx}]`,
        message: `Lô ${idx + 1}: Đã tự sửa ${block.repair.fixCount} dấu \\ của LaTeX (đầu tiên: ${block.repair.firstCommand}). Hãy xem lại công thức ở bước Xem trước.`,
      });
    }

    const parsed = svqfDocSchema.safeParse(block.data);
    if (!parsed.success) {
      const firstErr = parsed.error.issues[0];
      issues.push({
        severity: 'error',
        code: firstErr?.path[0] === 'format' || firstErr?.path[0] === 'version' ? 'E_FORMAT' : 'E_REQUIRED',
        path: firstErr?.path.join('.') ?? '',
        message: `Lô ${idx + 1}: ${parsed.error.issues
          .slice(0, 3)
          .map((e) => `${e.path.join('.') || 'root'}: ${e.message}`)
          .join('; ')}`,
      });
      return;
    }

    validDocs.push(parsed.data);
  });

  if (validDocs.length === 0) {
    return {
      doc: null,
      issues,
      errorCount: issues.filter((i) => i.severity === 'error').length,
      warningCount: issues.filter((i) => i.severity === 'warning').length,
      totalQuestions: 0,
    };
  }

  const merged = mergeSvqfDocs(validDocs);
  const validationIssues = validateSvqfDoc(merged, existingStems);
  const allIssues = [...issues, ...validationIssues];
  const totalQuestions = merged.sections.reduce((acc, s) => acc + s.questions.length, 0);

  return {
    doc: merged,
    issues: allIssues,
    errorCount: allIssues.filter((i) => i.severity === 'error').length,
    warningCount: allIssues.filter((i) => i.severity === 'warning').length,
    totalQuestions,
  };
}

/** Auto-fix safe warnings: strip A./B) prefixes, set lockOptions, clean AI artifacts, convert math delimiters, add numeric comma/dot variants. */
export function autoFixSvqfDoc(doc: SvqfDoc): { doc: SvqfDoc; fixedCount: number } {
  let fixedCount = 0;

  const cleanText = (s: string) => {
    let out = s;
    const stripped = out.replace(AI_ARTIFACT_RE, '');
    if (stripped !== out) {
      out = stripped;
      fixedCount += 1;
    }
    const delimFixed = out
      .replace(/\\\((.+?)\\\)/gs, (_, inner) => `$${inner.trim()}$`)
      .replace(/\\\[(.+?)\\\]/gs, (_, inner) => `$$${inner.trim()}$$`);
    if (delimFixed !== out) {
      out = delimFixed;
      fixedCount += 1;
    }
    return out;
  };

  const nextSections = doc.sections.map((sec) => ({
    ...sec,
    questions: sec.questions.map((q) => {
      const next: SvqfQuestion = { ...q, stem: cleanText(q.stem) };
      if (next.explanation) next.explanation = cleanText(next.explanation);

      if ((next.type === 'single' || next.type === 'multiple' || !next.type) && next.options) {
        let shouldLock = Boolean(next.lockOptions);
        next.options = next.options.map((opt) => {
          let cleaned = opt;
          if (PREFIX_RE.test(cleaned)) {
            cleaned = cleaned.replace(PREFIX_RE, '');
            fixedCount += 1;
          }
          if (!shouldLock && LOCK_HINT_RE.test(cleaned)) {
            shouldLock = true;
            fixedCount += 1;
          }
          return cleaned;
        });
        if (shouldLock) next.lockOptions = true;
      }

      if (next.type === 'short_text' && Array.isArray(next.answer)) {
        const extras: string[] = [];
        for (const acc of next.answer) {
          const m = /^(-?\d+)([.,])(\d+)$/.exec(acc.trim());
          if (m && !(m[3].length === 3 && m[1] !== '0' && m[1] !== '-0')) {
            const alt = `${m[1]}${m[2] === ',' ? '.' : ','}${m[3]}`;
            if (!next.answer.some((x) => x.trim() === alt) && !extras.includes(alt)) {
              extras.push(alt);
              fixedCount += 1;
            }
          }
        }
        if (extras.length > 0) {
          next.answer = [...next.answer, ...extras];
        }
      }

      return next;
    }),
  }));

  return { doc: { ...doc, sections: nextSections }, fixedCount };
}

export function buildFixPrompt(issues: SvqfIssue[]): string {
  const errors = issues.filter((i) => i.severity === 'error');
  const list = (errors.length > 0 ? errors : issues)
    .slice(0, 30)
    .map((i) => `- ${i.code}${i.path ? ` [${i.path}]` : ''}: ${i.message}`)
    .join('\n');

  return `Kết quả SVQF bạn gửi có lỗi. Hãy gửi lại CHỈ những câu bị lỗi đã sửa, giữ nguyên "key" của phần và "n" của câu, theo đúng định dạng SVQF v1 (khối \`\`\`json đầy đủ có "format": "studyvault.quiz", "version": 1, "sections").

LỖI CẦN SỬA:
${list}

QUY TẮC:
- "single": "answer" là MỘT chữ cái ("A", "B"...); "multiple": mảng chữ cái; "true_false": true/false; "short_text": mảng đáp án chấp nhận.
- Không ghi tiền tố "A.", "B)" trong phương án.
- Trong chuỗi JSON, viết \\\\ cho lệnh LaTeX (ví dụ "$\\\\frac{1}{2}$").
- Ngoài khối \`\`\`json, không viết gì thêm.`;
}

export function svqfToQuizSections(doc: SvqfDoc): QuizSection[] {
  return doc.sections.map((sec) => {
    const key = normalizeSectionKey(sec);
    const questions: QuizQuestion[] = sec.questions.map((q, idx) => {
      const type = q.type ?? 'single';
      const id = randomId('q');
      const n = q.n ?? idx + 1;

      if (type === 'true_false') {
        return {
          id,
          n,
          type,
          stem: q.stem,
          answer: Boolean(q.answer),
          explanation: q.explanation,
          tags: q.tags,
          difficulty: q.difficulty,
          source: q.source,
          confidence: q.confidence,
          note: q.note,
        };
      }

      if (type === 'short_text') {
        return {
          id,
          n,
          type,
          stem: q.stem,
          answer: Array.isArray(q.answer) ? q.answer : [String(q.answer)],
          explanation: q.explanation,
          tags: q.tags,
          difficulty: q.difficulty,
          source: q.source,
          confidence: q.confidence,
          note: q.note,
        };
      }

      const rawOpts = q.options ?? [];
      const options = rawOpts.map((md, oIdx) => ({
        id: indexToLetter(oIdx).toLowerCase(),
        md,
      }));

      const answer =
        type === 'single'
          ? String(q.answer).trim().toLowerCase()
          : (Array.isArray(q.answer) ? q.answer : [String(q.answer)]).map((a) => a.trim().toLowerCase());

      return {
        id,
        n,
        type,
        stem: q.stem,
        options,
        answer,
        explanation: q.explanation,
        lockOptions: q.lockOptions,
        tags: q.tags,
        difficulty: q.difficulty,
        source: q.source,
        confidence: q.confidence,
        note: q.note,
      };
    });

    return {
      id: randomId('sec'),
      key,
      title: sec.title,
      description: sec.description,
      questions,
    };
  });
}

export function quizToSvqfDoc(title: string, quiz: QuizData): SvqfDoc {
  return {
    format: 'studyvault.quiz',
    version: 1,
    title,
    language: 'vi',
    sections: quiz.sections.map((sec) => ({
      key: sec.key,
      title: sec.title,
      description: sec.description,
      questions: sec.questions.map((q) => {
        if (q.type === 'true_false') {
          return {
            n: q.n,
            type: 'true_false',
            stem: q.stem,
            answer: Boolean(q.answer),
            explanation: q.explanation,
            tags: q.tags,
            difficulty: q.difficulty,
            source: q.source,
            confidence: q.confidence,
            note: q.note,
          };
        }
        if (q.type === 'short_text') {
          return {
            n: q.n,
            type: 'short_text',
            stem: q.stem,
            answer: Array.isArray(q.answer) ? q.answer : [String(q.answer)],
            explanation: q.explanation,
            tags: q.tags,
            difficulty: q.difficulty,
            source: q.source,
            confidence: q.confidence,
            note: q.note,
          };
        }
        const opts = q.options ?? [];
        const answer =
          q.type === 'single'
            ? (() => {
                const idx = opts.findIndex((o) => o.id === q.answer);
                return indexToLetter(idx >= 0 ? idx : 0);
              })()
            : (Array.isArray(q.answer) ? q.answer : []).map((aid) => {
                const idx = opts.findIndex((o) => o.id === aid);
                return indexToLetter(idx >= 0 ? idx : 0);
              });
        return {
          n: q.n,
          type: q.type,
          stem: q.stem,
          options: opts.map((o) => o.md),
          answer,
          explanation: q.explanation,
          lockOptions: q.lockOptions,
          tags: q.tags,
          difficulty: q.difficulty,
          source: q.source,
          confidence: q.confidence,
          note: q.note,
        };
      }),
    })),
  };
}
