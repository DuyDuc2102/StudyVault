import JSON5 from 'json5';
import { indexToLetter, slugify } from '../lib/text';
import type { SvqfDoc, SvqfSection } from './svqf';

interface LegacyQuestion {
  n?: number;
  q?: string;
  o?: string[];
  a?: number;
  k?: number | boolean;
  e?: string;
}

interface LegacyBank {
  id?: string;
  name?: string;
  desc?: string;
  qs?: LegacyQuestion[];
}

interface LegacyQuizData {
  banks?: LegacyBank[];
}

/**
 * Safely parse legacy `window.QUIZ_DATA = { banks: [...] }` JS/JSON without using eval().
 */
export function parseLegacyQuizData(input: string): { doc: SvqfDoc | null; error?: string } {
  let text = input.trim();
  if (!text) return { doc: null, error: 'Nội dung rỗng.' };

  // Strip `window.QUIZ_DATA =` or `const QUIZ_DATA =` prefix safely
  text = text.replace(/^(?:window\.)?(?:(?:const|let|var)\s+)?QUIZ_DATA\s*=\s*/i, '');
  text = text.replace(/;\s*$/, '').trim();

  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace < 0 || lastBrace <= firstBrace) {
    return { doc: null, error: 'Không tìm thấy đối tượng { banks: [...] }.' };
  }
  const jsonSlice = text.slice(firstBrace, lastBrace + 1);

  let parsed: LegacyQuizData;
  try {
    parsed = JSON5.parse(jsonSlice) as LegacyQuizData;
  } catch (err) {
    return { doc: null, error: err instanceof Error ? err.message : 'Không đọc được cú pháp QUIZ_DATA.' };
  }

  if (!parsed || !Array.isArray(parsed.banks) || parsed.banks.length === 0) {
    return { doc: null, error: 'Không có mảng "banks" hợp lệ trong QUIZ_DATA.' };
  }

  const sections: SvqfSection[] = [];
  for (let bIdx = 0; bIdx < parsed.banks.length; bIdx += 1) {
    const bank = parsed.banks[bIdx];
    const qs = Array.isArray(bank.qs) ? bank.qs : [];
    if (qs.length === 0) continue;

    const rawKey = (bank.id ?? bank.name ?? `p${bIdx + 1}`).toString();
    const key = slugify(rawKey).replace(/-/g, '_').slice(0, 32) || `p${bIdx + 1}`;
    const title = bank.name?.trim() || `Phần ${bIdx + 1}`;

    sections.push({
      key,
      title,
      description: bank.desc?.trim() || undefined,
      questions: qs.map((q, qIdx) => {
        const opts = Array.isArray(q.o) ? q.o.map(String) : [];
        const ansIdx = typeof q.a === 'number' ? q.a : 0;
        return {
          n: typeof q.n === 'number' && q.n >= 1 ? Math.floor(q.n) : qIdx + 1,
          type: 'single',
          stem: String(q.q ?? '').trim(),
          options: opts,
          answer: indexToLetter(ansIdx),
          lockOptions: q.k ? true : undefined,
          explanation: q.e ? String(q.e) : undefined,
        };
      }),
    });
  }

  if (sections.length === 0) {
    return { doc: null, error: 'Không tìm thấy câu hỏi nào trong các phần.' };
  }

  return {
    doc: {
      format: 'studyvault.quiz',
      version: 1,
      title: 'Nhập từ QUIZ_DATA cũ',
      language: 'vi',
      sections,
    },
  };
}
