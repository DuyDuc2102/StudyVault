import React, { useEffect, useId, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import 'katex/dist/katex.min.css';
import { CheckCircle2, XCircle, AlertCircle, Info, Lightbulb, AlertTriangle, ShieldAlert, Copy, Check } from 'lucide-react';
import { parseEmbeddedQuizJson, splitMarkdownWithEmbeddedQuizzes } from '../formats/svlf';
import { indexToLetter, slugify } from '../lib/text';

const sanitizeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), 'details', 'summary', 'kbd', 'sub', 'sup', 'mark', 'br'],
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code ?? []), 'className'],
    span: [...(defaultSchema.attributes?.span ?? []), 'className', 'style'],
    div: [...(defaultSchema.attributes?.div ?? []), 'className'],
  },
};

const MermaidBlock: React.FC<{ code: string }> = ({ code }) => {
  const id = useId().replace(/:/g, '');
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'default';
        mermaid.initialize({ startOnLoad: false, theme, securityLevel: 'strict' });
        const { svg } = await mermaid.render(`sv_mermaid_${id}`, code);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          setError(null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Lỗi vẽ Mermaid');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (error) {
    return (
      <div className="my-3 p-3 rounded-md border border-warning/40 bg-warning-soft text-xs">
        <div className="font-semibold text-warning mb-1">Không vẽ được sơ đồ Mermaid</div>
        <pre className="m-0 overflow-x-auto">{code}</pre>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="my-4 p-3 rounded-md border border-border bg-surface overflow-x-auto flex justify-center"
    />
  );
};

const CodeBlock: React.FC<{ className?: string; children?: React.ReactNode }> = ({ className, children }) => {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className ?? '');
  const lang = match?.[1]?.toLowerCase();
  const text = String(children ?? '').replace(/\n$/, '');

  if (lang === 'mermaid') {
    return <MermaidBlock code={text} />;
  }

  if (!match && !text.includes('\n')) {
    return <code className={className}>{children}</code>;
  }

  return (
    <div className="relative group my-3">
      <div className="flex items-center justify-between px-3 py-1 bg-surface-2 border border-b-0 border-border rounded-t-md text-xs text-muted">
        <span className="font-mono">{lang || 'text'}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1 hover:text-text cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Đã chép' : 'Copy'}
        </button>
      </div>
      <pre className="!mt-0 !rounded-t-none">
        <code className={className}>{text}</code>
      </pre>
    </div>
  );
};

function transformCallouts(md: string): string {
  // Rewrite GitHub alert blockquotes (> [!TIP]) into a simple HTML wrapper handled gracefully
  return md.replace(
    /^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*\n((?:>.*\n?)*)/gim,
    (_, kind: string, rest: string) => {
      const k = kind.toUpperCase();
      const body = rest.replace(/^>\s?/gm, '').trim();
      return `\n<div class="sv-callout sv-callout-${k.toLowerCase()}" data-callout="${k}">\n\n${body}\n\n</div>\n`;
    }
  );
}

const CALLOUT_META: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  NOTE: { label: 'Ghi chú', icon: <Info className="w-4 h-4" />, cls: 'border-info/40 bg-info-soft text-info' },
  TIP: { label: 'Mẹo', icon: <Lightbulb className="w-4 h-4" />, cls: 'border-success/40 bg-success-soft text-success' },
  IMPORTANT: { label: 'Quan trọng', icon: <AlertCircle className="w-4 h-4" />, cls: 'border-accent/40 bg-accent-soft text-accent-text' },
  WARNING: { label: 'Lưu ý', icon: <AlertTriangle className="w-4 h-4" />, cls: 'border-warning/40 bg-warning-soft text-warning' },
  CAUTION: { label: 'Cảnh báo', icon: <ShieldAlert className="w-4 h-4" />, cls: 'border-danger/40 bg-danger-soft text-danger' },
};

const EmbeddedQuizCard: React.FC<{ rawJson: string }> = ({ rawJson }) => {
  const parsed = parseEmbeddedQuizJson(rawJson);
  const [selected, setSelected] = useState<string | null>(null);
  const [tfVal, setTfVal] = useState<boolean | null>(null);

  if (parsed.error || !parsed.question) {
    return (
      <div className="my-4 p-3 rounded-md border border-warning/40 bg-warning-soft text-xs text-warning">
        Không đọc được câu hỏi nhúng <code>:::quiz</code>: {parsed.error}
      </div>
    );
  }

  const q = parsed.question;
  const isTf = q.type === 'true_false';
  const answered = isTf ? tfVal !== null : selected !== null;
  const isCorrect = isTf
    ? tfVal === q.answer
    : typeof q.answer === 'string' && selected === q.answer.toUpperCase();

  return (
    <div className="my-5 p-4 rounded-lg border border-border bg-surface shadow-sm">
      <div className="text-xs font-medium text-accent-text mb-2">Câu hỏi kiểm tra nhanh</div>
      <div className="text-sm font-medium text-text mb-3">
        <MarkdownSimple content={q.stem} compact />
      </div>
      {isTf ? (
        <div className="flex gap-2">
          {[true, false].map((val) => {
            const picked = tfVal === val;
            const correctOpt = q.answer === val;
            let cls = 'bg-bg border-border hover:bg-surface-2';
            if (answered) {
              if (correctOpt) cls = 'bg-success-soft border-success text-success';
              else if (picked) cls = 'bg-danger-soft border-danger text-danger';
            }
            return (
              <button
                key={String(val)}
                type="button"
                onClick={() => setTfVal(val)}
                className={`px-4 py-2 rounded-md border text-sm font-medium cursor-pointer transition-colors ${cls}`}
              >
                {val ? 'Đúng' : 'Sai'}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {(q.options ?? []).map((opt, idx) => {
            const letter = indexToLetter(idx);
            const picked = selected === letter;
            const correctOpt = typeof q.answer === 'string' && q.answer.toUpperCase() === letter;
            let cls = 'bg-bg border-border hover:bg-surface-2';
            if (answered) {
              if (correctOpt) cls = 'bg-success-soft border-success text-success';
              else if (picked) cls = 'bg-danger-soft border-danger text-danger';
            }
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelected(letter)}
                className={`w-full text-left px-3 py-2 rounded-md border text-sm flex items-start gap-2.5 cursor-pointer transition-colors ${cls}`}
              >
                <span className="w-6 h-6 rounded-full border border-current/30 flex items-center justify-center text-xs font-semibold shrink-0">
                  {letter}
                </span>
                <span className="flex-1">
                  <MarkdownSimple content={opt} compact />
                </span>
              </button>
            );
          })}
        </div>
      )}
      {answered && (
        <div className={`mt-3 p-2.5 rounded-md text-xs flex items-start gap-2 ${isCorrect ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'}`}>
          {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
          <div>
            <div className="font-semibold">{isCorrect ? 'Chính xác!' : `Chưa đúng. Đáp án đúng: ${String(q.answer)}`}</div>
            {q.explanation && (
              <div className="mt-1 text-text">
                <MarkdownSimple content={q.explanation} compact />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

function getTextFromChildren(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getTextFromChildren).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getTextFromChildren(node.props.children);
  }
  return '';
}

const MarkdownSimple: React.FC<{ content: string; compact?: boolean; enableHeadingsId?: boolean }> = ({
  content,
  compact = false,
  enableHeadingsId = false,
}) => {
  const usedSlugs = new Map<string, number>();
  const nextSlug = (text: string) => {
    const base = slugify(text);
    const c = usedSlugs.get(base) ?? 0;
    usedSlugs.set(base, c + 1);
    return c === 0 ? base : `${base}-${c}`;
  };

  const processed = transformCallouts(content);

  return (
    <div className={`sv-prose ${compact ? 'sv-prose-compact' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema], rehypeKatex]}
        components={{
          code: ({ className, children }) => <CodeBlock className={className}>{children}</CodeBlock>,
          pre: ({ children }) => <>{children}</>,
          h2: ({ children }) => {
            const id = enableHeadingsId ? nextSlug(getTextFromChildren(children)) : undefined;
            return <h2 id={id}>{children}</h2>;
          },
          h3: ({ children }) => {
            const id = enableHeadingsId ? nextSlug(getTextFromChildren(children)) : undefined;
            return <h3 id={id}>{children}</h3>;
          },
          div: ({ className, children, ...rest }) => {
            const match = /sv-callout-(note|tip|important|warning|caution)/.exec(className ?? '');
            if (match) {
              const key = match[1].toUpperCase();
              const meta = CALLOUT_META[key] ?? CALLOUT_META.NOTE;
              return (
                <div className={`my-4 p-3.5 rounded-md border-l-4 border ${meta.cls}`}>
                  <div className="flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wide mb-1">
                    {meta.icon}
                    <span>{meta.label}</span>
                  </div>
                  <div className="text-text text-sm">{children}</div>
                </div>
              );
            }
            return (
              <div className={className} {...rest}>
                {children}
              </div>
            );
          },
          a: ({ href, children }) => (
            <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {processed}
      </ReactMarkdown>
    </div>
  );
};

export const Markdown: React.FC<{
  content: string;
  compact?: boolean;
  allowEmbeddedQuiz?: boolean;
  enableHeadingsId?: boolean;
}> = ({ content, compact = false, allowEmbeddedQuiz = false, enableHeadingsId = false }) => {
  if (!allowEmbeddedQuiz || !content.includes(':::quiz')) {
    return <MarkdownSimple content={content} compact={compact} enableHeadingsId={enableHeadingsId} />;
  }

  const segments = splitMarkdownWithEmbeddedQuizzes(content);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.kind === 'quiz' ? (
          <EmbeddedQuizCard key={`qz-${idx}`} rawJson={seg.content} />
        ) : (
          <MarkdownSimple key={`md-${idx}`} content={seg.content} compact={compact} enableHeadingsId={enableHeadingsId} />
        )
      )}
    </>
  );
};
