import { slugify } from '../lib/text';
import { svqfQuestionSchema, type SvqfQuestion } from './svqf';

export const SVLF_VERSION = 2 as const;

export interface SvlfFrontMatter {
  format: 'studyvault.lesson';
  version: 1 | 2;
  title: string;
  summary?: string;
  tags?: string[];
  layout?: 'flow' | 'paged';
}

export interface TocHeading {
  level: 2 | 3;
  text: string;
  slug: string;
}

export interface SvlfIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

export interface SvlfParseResult {
  frontMatter: SvlfFrontMatter | null;
  body: string;
  headings: TocHeading[];
  pages: string[];
  issues: SvlfIssue[];
}

export interface EmbeddedQuizBlock {
  question?: SvqfQuestion;
  error?: string;
}

function parseYamlSubset(raw: string): { data: Record<string, unknown>; error?: string } {
  const data: Record<string, unknown> = {};
  const lines = raw.split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i += 1;
      continue;
    }
    const colon = line.indexOf(':');
    if (colon <= 0 || /^\s/.test(line)) {
      return { data, error: `Dòng front matter không hợp lệ: "${line}"` };
    }
    const key = line.slice(0, colon).trim();
    let val = line.slice(colon + 1).trim();

    if (val === '') {
      // Check for YAML list items "- value"
      const items: string[] = [];
      let j = i + 1;
      while (j < lines.length && /^\s+-\s+/.test(lines[j])) {
        items.push(lines[j].replace(/^\s+-\s+/, '').trim().replace(/^["']|["']$/g, ''));
        j += 1;
      }
      data[key] = items;
      i = j;
      continue;
    }

    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner
            .split(',')
            .map((p) => p.trim().replace(/^["']|["']$/g, ''))
            .filter(Boolean)
        : [];
    } else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      data[key] = val.slice(1, -1);
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else if (/^\d+$/.test(val)) {
      data[key] = Number(val);
    } else {
      // Strip inline comment preceded by space
      const commentIdx = val.indexOf(' #');
      if (commentIdx >= 0) val = val.slice(0, commentIdx).trim();
      data[key] = val;
    }

    i += 1;
  }

  return { data };
}

export function extractMarkdownBlocks(input: string): string[] {
  const normalized = input.replace(/\r\n/g, '\n').normalize('NFC').trim();
  if (!normalized) return [];

  // 4-backtick outer fence (recommended for SVLF)
  const fourTick = /````(?:markdown|md)?\s*\n([\s\S]*?)````/gi;
  const blocks: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = fourTick.exec(normalized)) !== null) {
    blocks.push(match[1].trim());
  }
  if (blocks.length > 0) return blocks;

  // Fallback: 3-backtick markdown block
  const threeStart = normalized.search(/^```(?:markdown|md)\s*$/m);
  if (threeStart >= 0) {
    const afterOpen = normalized.indexOf('\n', threeStart);
    const lastClose = normalized.lastIndexOf('\n```');
    if (afterOpen >= 0 && lastClose > afterOpen) {
      return [normalized.slice(afterOpen + 1, lastClose).trim()];
    }
  }

  // Fallback: plain front matter document
  const fmStart = normalized.search(/^---\s*$/m);
  if (fmStart >= 0) {
    return [normalized.slice(fmStart).trim()];
  }

  return [normalized];
}

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split('\n');
  const headings: TocHeading[] = [];
  const used = new Map<string, number>();
  let inCode = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (m) {
      const level = m[1].length as 2 | 3;
      const text = m[2].replace(/[*_`]/g, '').trim();
      const base = slugify(text);
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const slug = count === 0 ? base : `${base}-${count}`;
      headings.push({ level, text, slug });
    }
  }

  return headings;
}

export function splitLessonPages(markdown: string): string[] {
  const lines = markdown.split('\n');
  const pages: string[] = [];
  let buf: string[] = [];
  let inCode = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
    }
    if (!inCode && /^\s*<!--\s*pagebreak\s*-->\s*$/i.test(line)) {
      pages.push(buf.join('\n').trim());
      buf = [];
      continue;
    }
    buf.push(line);
  }
  pages.push(buf.join('\n').trim());
  return pages.filter((p) => p.length > 0);
}

/** Parse inline :::quiz { ... } ::: blocks out of a lesson body. */
export function splitMarkdownWithEmbeddedQuizzes(
  markdown: string
): Array<{ kind: 'md'; content: string } | { kind: 'quiz'; content: string; raw: string }> {
  const segments: Array<{ kind: 'md'; content: string } | { kind: 'quiz'; content: string; raw: string }> = [];
  const lines = markdown.split('\n');
  let mdBuf: string[] = [];
  let inCode = false;
  let i = 0;

  const flushMd = () => {
    const text = mdBuf.join('\n');
    if (text.trim()) segments.push({ kind: 'md', content: text });
    mdBuf = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      mdBuf.push(line);
      i += 1;
      continue;
    }
    if (!inCode && /^\s*:::quiz\s*$/.test(line)) {
      flushMd();
      const rawLines = [line];
      const inner: string[] = [];
      i += 1;
      let closed = false;
      while (i < lines.length) {
        rawLines.push(lines[i]);
        if (/^\s*:::\s*$/.test(lines[i])) {
          closed = true;
          i += 1;
          break;
        }
        inner.push(lines[i]);
        i += 1;
      }
      if (closed) {
        segments.push({ kind: 'quiz', content: inner.join('\n').trim(), raw: rawLines.join('\n') });
      } else {
        mdBuf.push(...rawLines);
      }
      continue;
    }
    mdBuf.push(line);
    i += 1;
  }
  flushMd();
  return segments;
}

export function parseEmbeddedQuizJson(rawJson: string): EmbeddedQuizBlock {
  try {
    const cleaned = rawJson
      .replace(/^```(?:json)?\s*\n/i, '')
      .replace(/\n```\s*$/, '')
      .trim();
    const obj = JSON.parse(cleaned);
    const parsed = svqfQuestionSchema.safeParse(obj);
    if (!parsed.success) {
      return { error: parsed.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ') };
    }
    return { question: parsed.data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'JSON câu hỏi nhúng không hợp lệ.' };
  }
}

export function parseSvlfInput(input: string): SvlfParseResult {
  const blocks = extractMarkdownBlocks(input);
  const issues: SvlfIssue[] = [];

  if (blocks.length === 0) {
    return {
      frontMatter: null,
      body: '',
      headings: [],
      pages: [],
      issues: [{ severity: 'error', code: 'E_EMPTY', message: 'Chưa có nội dung bài học.' }],
    };
  }

  let firstFm: SvlfFrontMatter | null = null;
  const bodies: string[] = [];

  blocks.forEach((block, idx) => {
    const fmMatch = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(block);
    if (!fmMatch) {
      if (idx === 0) {
        issues.push({
          severity: 'warning',
          code: 'W_NO_FRONTMATTER',
          message: 'Không tìm thấy front matter `---`, sẽ dùng nội dung trực tiếp làm thân bài.',
        });
      }
      bodies.push(block.trim());
      return;
    }

    const { data, error } = parseYamlSubset(fmMatch[1]);
    if (error) {
      issues.push({ severity: 'error', code: 'E_YAML', message: error });
      return;
    }

    if (idx === 0) {
      if (data.format !== 'studyvault.lesson') {
        issues.push({
          severity: 'error',
          code: 'E_FORMAT',
          message: 'Thiếu hoặc sai `format: studyvault.lesson`.',
        });
      }
      const version = data.version === 1 || data.version === 2 ? data.version : 2;
      const title = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : '';
      if (!title) {
        issues.push({ severity: 'error', code: 'E_REQUIRED', message: 'Thiếu trường bắt buộc `title`.' });
      }
      firstFm = {
        format: 'studyvault.lesson',
        version,
        title: title || 'Bài học mới',
        summary: typeof data.summary === 'string' ? data.summary : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
        layout: data.layout === 'paged' ? 'paged' : 'flow',
      };
    }

    bodies.push(fmMatch[2].trim());
  });

  const body = bodies.filter(Boolean).join('\n\n');
  const headings = extractHeadings(body);
  const pages = splitLessonPages(body);

  // Check for H1 inside body
  if (/^#\s+/m.test(body.replace(/```[\s\S]*?```/g, ''))) {
    issues.push({
      severity: 'warning',
      code: 'W_H1',
      message: 'Thân bài có heading cấp 1 (`# `). Nên dùng `##` trở xuống.',
    });
  }

  // Validate embedded :::quiz blocks
  const segs = splitMarkdownWithEmbeddedQuizzes(body);
  let hasEmbeddedQuiz = false;
  for (const seg of segs) {
    if (seg.kind === 'quiz') {
      hasEmbeddedQuiz = true;
      const res = parseEmbeddedQuizJson(seg.content);
      if (res.error) {
        issues.push({
          severity: 'warning',
          code: 'W_QUIZ_JSON',
          message: `Khối :::quiz lỗi: ${res.error}`,
        });
      }
    }
  }

  if (hasEmbeddedQuiz && firstFm && (firstFm as SvlfFrontMatter).version === 1) {
    issues.push({
      severity: 'warning',
      code: 'W_QUIZ_V1',
      message: 'Bài có khối :::quiz nhưng front matter ghi version: 1 (khuyến nghị version: 2).',
    });
  }

  return {
    frontMatter: firstFm,
    body,
    headings,
    pages,
    issues,
  };
}
