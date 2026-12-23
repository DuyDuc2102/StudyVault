import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Save,
  Sparkles,
  Wand2,
  XCircle,
} from 'lucide-react';
import { getTemplateById, PROMPT_TEMPLATES, type PromptTemplate } from '../ai/templates';
import { Markdown } from '../components/Markdown';
import { isImageIcon } from '../components/SpaceIcon';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';
import { parseLegacyQuizData } from '../formats/legacyQuizData';
import { parseSvlfInput } from '../formats/svlf';
import {
  autoFixSvqfDoc,
  buildFixPrompt,
  parseSvqfText,
  svqfToQuizSections,
  type SvqfDoc,
} from '../formats/svqf';
import { useVaultStore } from '../store/useVaultStore';

type Step = 'template' | 'options' | 'prompt' | 'paste' | 'check' | 'save';

const STEPS: Array<{ id: Step; label: string }> = [
  { id: 'template', label: '1. Mẫu' },
  { id: 'options', label: '2. Tuỳ chọn' },
  { id: 'prompt', label: '3. Copy prompt' },
  { id: 'paste', label: '4. Dán kết quả' },
  { id: 'check', label: '5. Kiểm tra' },
  { id: 'save', label: '6. Lưu' },
];

export const ImportWizardPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { vault, createItem, updateItemQuiz } = useVaultStore();
  const { notify } = useNotify();

  const initialTemplate = getTemplateById(searchParams.get('template') ?? '') ?? PROMPT_TEMPLATES[0];
  const initialStep = (searchParams.get('step') as Step | null) ?? 'template';

  const [step, setStep] = useState<Step>(STEPS.some((s) => s.id === initialStep) ? initialStep : 'template');
  const [template, setTemplate] = useState<PromptTemplate>(initialTemplate);
  const [opts, setOpts] = useState<Record<string, string | number | boolean>>(() => {
    const o: Record<string, string | number | boolean> = {};
    for (const opt of initialTemplate.options) o[opt.key] = opt.defaultValue;
    return o;
  });

  useEffect(() => {
    const tid = searchParams.get('template');
    if (!tid) return;
    const found = getTemplateById(tid);
    if (found && found.id !== template.id) {
      setTemplate(found);
      const o: Record<string, string | number | boolean> = {};
      for (const opt of found.options) o[opt.key] = opt.defaultValue;
      setOpts(o);
    }
  }, [searchParams, template.id]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [rawPaste, setRawPaste] = useState('');
  const [legacyMode, setLegacyMode] = useState(false);
  const [fixedDocOverride, setFixedDocOverride] = useState<SvqfDoc | null>(null);

  // Save target
  const [targetSpaceId, setTargetSpaceId] = useState<string>(searchParams.get('space') ?? vault.spaces[0]?.id ?? '');
  const [targetItemId, setTargetItemId] = useState<string>(searchParams.get('item') ?? '');
  const [newTitle, setNewTitle] = useState('');
  const [saveMode, setSaveMode] = useState<'new' | 'append' | 'replace'>(
    searchParams.get('item') ? 'append' : 'new'
  );

  const selectTemplate = (tpl: PromptTemplate) => {
    setTemplate(tpl);
    const defaults: Record<string, string | number | boolean> = {};
    for (const opt of tpl.options) defaults[opt.key] = opt.defaultValue;
    setOpts(defaults);
    setFixedDocOverride(null);
    setStep('options');
  };

  const renderedPrompt = useMemo(() => template.render(opts), [template, opts]);

  const svqfParsed = useMemo(() => {
    if (template.output !== 'svqf') return null;
    if (fixedDocOverride) {
      return parseSvqfText(JSON.stringify(fixedDocOverride));
    }
    if (!rawPaste.trim()) return null;
    if (legacyMode) {
      const leg = parseLegacyQuizData(rawPaste);
      if (leg.error || !leg.doc) {
        return {
          doc: null,
          issues: [{ severity: 'error' as const, code: 'E_JSON' as const, path: '', message: leg.error ?? 'Lỗi đọc QUIZ_DATA' }],
          errorCount: 1,
          warningCount: 0,
          totalQuestions: 0,
        };
      }
      return parseSvqfText(JSON.stringify(leg.doc));
    }
    return parseSvqfText(rawPaste);
  }, [template.output, rawPaste, legacyMode, fixedDocOverride]);

  const svlfParsed = useMemo(() => {
    if (template.output !== 'svlf' || !rawPaste.trim()) return null;
    return parseSvlfInput(rawPaste);
  }, [template.output, rawPaste]);

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(renderedPrompt);
    setCopiedPrompt(true);
    notify('Đã sao chép prompt!', 'success');
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleAutoFix = () => {
    if (!svqfParsed?.doc) return;
    const { doc, fixedCount } = autoFixSvqfDoc(svqfParsed.doc);
    if (fixedCount === 0) {
      notify('Không có cảnh báo nào sửa tự động được.', 'info');
      return;
    }
    setFixedDocOverride(doc);
    notify(`Đã tự sửa ${fixedCount} chỗ.`, 'success');
  };

  const handleCopyFixPrompt = () => {
    if (!svqfParsed) return;
    navigator.clipboard?.writeText(buildFixPrompt(svqfParsed.issues));
    notify('Đã sao chép prompt sửa lỗi. Dán lại cho AI của bạn.', 'success');
  };

  const handleSave = () => {
    const targetSpace = vault.spaces.find((s) => s.id === targetSpaceId) ?? vault.spaces[0];
    if (!targetSpace) {
      notify('Hãy tạo ít nhất một không gian trước khi lưu.', 'error');
      return;
    }

    if (template.output === 'svqf') {
      if (!svqfParsed?.doc || svqfParsed.errorCount > 0) {
        notify('Vui lòng sửa hết lỗi trước khi lưu.', 'error');
        return;
      }
      const sections = svqfToQuizSections(svqfParsed.doc);
      if (saveMode === 'new' || !targetItemId) {
        const title = newTitle.trim() || svqfParsed.doc.title || 'Quiz nhập bằng AI';
        const created = createItem({
          spaceId: targetSpace.id,
          type: 'quiz',
          title,
          summary: `Nhập ${svqfParsed.totalQuestions} câu hỏi từ ${template.id}.`,
          groupLabel: 'Luyện tập',
          status: 'published',
          quiz: {
            sections,
            settings: {
              modes: 'both',
              defaultTimeMinutes: Math.max(10, Math.round(svqfParsed.totalQuestions * 0.8)),
              showExplanationInExam: true,
              openBank: true,
            },
          },
        });
        notify(`Đã tạo quiz "${created.title}" với ${svqfParsed.totalQuestions} câu!`, 'success');
        navigate(`/s/${targetSpace.slug}/${created.slug}`);
      } else {
        const existing = vault.items.find((i) => i.id === targetItemId && i.quiz);
        if (!existing?.quiz) {
          notify('Không tìm thấy quiz đích.', 'error');
          return;
        }
        const nextSections =
          saveMode === 'replace'
            ? sections
            : (() => {
                const map = new Map(existing.quiz.sections.map((s) => [s.key, { ...s, questions: [...s.questions] }]));
                for (const s of sections) {
                  const found = map.get(s.key);
                  if (found) found.questions.push(...s.questions);
                  else map.set(s.key, s);
                }
                return [...map.values()];
              })();
        updateItemQuiz(existing.id, { ...existing.quiz, sections: nextSections });
        notify(
          saveMode === 'replace'
            ? `Đã thay thế toàn bộ câu hỏi của "${existing.title}".`
            : `Đã thêm ${svqfParsed.totalQuestions} câu vào "${existing.title}".`,
          'success'
        );
        navigate(`/s/${targetSpace.slug}/${existing.slug}`);
      }
    } else {
      if (!svlfParsed || !svlfParsed.body.trim()) {
        notify('Chưa có nội dung bài học.', 'error');
        return;
      }
      const title = newTitle.trim() || svlfParsed.frontMatter?.title || 'Bài học nhập bằng AI';
      const created = createItem({
        spaceId: targetSpace.id,
        type: 'lesson',
        title,
        summary: svlfParsed.frontMatter?.summary ?? 'Bài học nhập từ trợ lý AI.',
        groupLabel: 'Tài liệu',
        status: 'published',
        lesson: {
          markdown: svlfParsed.body,
          layout: svlfParsed.frontMatter?.layout ?? 'flow',
          tags: svlfParsed.frontMatter?.tags,
        },
      });
      notify(`Đã lưu bài học "${created.title}"!`, 'success');
      navigate(`/s/${targetSpace.slug}/${created.slug}`);
    }
  };

  const spaceQuizItems = vault.items.filter((i) => i.spaceId === targetSpaceId && i.type === 'quiz');

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-text flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" /> Trợ lý nhập liệu AI
        </h1>
        <p className="text-sm text-muted mt-0.5">
          Không cần API trả phí: copy prompt mẫu → dán vào AI của bạn cùng tài liệu → dán kết quả về đây.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex overflow-x-auto gap-1.5 pb-1">
        {STEPS.map((s) => {
          const active = s.id === step;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-accent text-white border-accent'
                  : 'bg-surface text-muted border-border hover:text-text'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Step 1: Choose Template */}
      {step === 'template' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROMPT_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => selectTemplate(tpl)}
              className={`text-left p-4 rounded-lg border bg-surface hover:border-accent transition-colors cursor-pointer space-y-2 ${
                tpl.id === template.id ? 'border-accent' : 'border-border'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm text-text">{tpl.title}</span>
                <Badge tone={tpl.output === 'svqf' ? 'accent' : 'success'}>
                  {tpl.output.toUpperCase()} v{tpl.outputVersion}
                </Badge>
              </div>
              <p className="text-xs text-muted leading-relaxed">{tpl.description}</p>
              <p className="text-[11px] text-accent-text">Đính kèm: {tpl.attachHint}</p>
            </button>
          ))}
        </div>
      )}

      {/* Step 2: Options */}
      {step === 'options' && (
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4 max-w-2xl">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-text">{template.title}</h2>
            <Badge tone="accent">{template.output.toUpperCase()}</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {template.options.map((opt) => (
              <label key={opt.key} className="block">
                <span className="text-xs text-muted block mb-1">{opt.label}</span>
                {opt.type === 'select' && (
                  <select
                    value={String(opts[opt.key] ?? opt.defaultValue)}
                    onChange={(e) => setOpts((p) => ({ ...p, [opt.key]: e.target.value }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                  >
                    {opt.choices?.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                )}
                {opt.type === 'number' && (
                  <input
                    type="number"
                    min={opt.min}
                    max={opt.max}
                    value={Number(opts[opt.key] ?? opt.defaultValue)}
                    onChange={(e) => setOpts((p) => ({ ...p, [opt.key]: Number(e.target.value) }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                  />
                )}
                {opt.type === 'text' && (
                  <input
                    type="text"
                    value={String(opts[opt.key] ?? '')}
                    placeholder={opt.placeholder}
                    onChange={(e) => setOpts((p) => ({ ...p, [opt.key]: e.target.value }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                  />
                )}
                {opt.type === 'boolean' && (
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      checked={Boolean(opts[opt.key])}
                      onChange={(e) => setOpts((p) => ({ ...p, [opt.key]: e.target.checked }))}
                    />
                    <span className="text-sm text-text">Bật</span>
                  </div>
                )}
              </label>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <Button variant="secondary" onClick={() => setStep('template')}>
              <ArrowLeft className="w-4 h-4" /> Chọn mẫu khác
            </Button>
            <Button variant="primary" onClick={() => setStep('prompt')}>
              Xem & Copy prompt <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Copy Prompt */}
      {step === 'prompt' && (
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-base text-text">Copy prompt này gửi cho AI của bạn</h2>
              <p className="text-xs text-muted mt-0.5">{template.attachHint}</p>
            </div>
            <Button variant="primary" size="lg" onClick={handleCopyPrompt}>
              {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedPrompt ? 'Đã copy ✓' : 'Copy prompt'}
            </Button>
          </div>
          <pre className="p-4 bg-bg border border-border rounded-md text-xs font-mono whitespace-pre-wrap max-h-[420px] overflow-y-auto text-text leading-relaxed">
            {renderedPrompt}
          </pre>
          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep('options')}>
              <ArrowLeft className="w-4 h-4" /> Sửa tuỳ chọn
            </Button>
            <Button variant="primary" onClick={() => setStep('paste')}>
              Tôi đã có kết quả, dán vào →
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Paste */}
      {step === 'paste' && (
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-semibold text-base text-text">
                Dán kết quả {template.output.toUpperCase()} từ AI
              </h2>
              <p className="text-xs text-muted">
                Hỗ trợ dán nguyên câu trả lời có nhiều lô ```json (sẽ tự gộp theo section key) và tự sửa lỗi escape LaTeX.
              </p>
            </div>
            {template.output === 'svqf' && (
              <label className="flex items-center gap-2 text-xs text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={legacyMode}
                  onChange={(e) => {
                    setLegacyMode(e.target.checked);
                    setFixedDocOverride(null);
                  }}
                />
                Nhập dữ liệu cũ <code>window.QUIZ_DATA</code>
              </label>
            )}
          </div>
          <textarea
            value={rawPaste}
            onChange={(e) => {
              setRawPaste(e.target.value);
              setFixedDocOverride(null);
            }}
            placeholder={
              template.output === 'svqf'
                ? 'Dán khối ```json ... ``` hoặc window.QUIZ_DATA = { banks: [...] } tại đây…'
                : 'Dán bài học ````markdown ... ```` (SVLF) tại đây…'
            }
            className="w-full min-h-[280px] p-3.5 font-mono text-xs bg-bg border border-border rounded-md text-text resize-y"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setRawPaste(template.example);
                setFixedDocOverride(null);
              }}
            >
              Thử với dữ liệu mẫu
            </Button>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setStep('prompt')}>
                <ArrowLeft className="w-4 h-4" /> Quay lại
              </Button>
              <Button variant="primary" disabled={!rawPaste.trim()} onClick={() => setStep('check')}>
                Kiểm tra kết quả <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Check */}
      {step === 'check' && (
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          {template.output === 'svqf' && svqfParsed && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge tone="accent">{svqfParsed.totalQuestions} câu hỏi</Badge>
                  <Badge tone={svqfParsed.errorCount > 0 ? 'danger' : 'success'}>
                    {svqfParsed.errorCount} lỗi chặn
                  </Badge>
                  <Badge tone={svqfParsed.warningCount > 0 ? 'warning' : 'neutral'}>
                    {svqfParsed.warningCount} cảnh báo
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {svqfParsed.warningCount > 0 && (
                    <Button variant="secondary" size="sm" onClick={handleAutoFix}>
                      <Wand2 className="w-4 h-4" /> Sửa tự động
                    </Button>
                  )}
                  {svqfParsed.issues.length > 0 && (
                    <Button variant="secondary" size="sm" onClick={handleCopyFixPrompt}>
                      <Copy className="w-4 h-4" /> Tạo prompt sửa lỗi
                    </Button>
                  )}
                </div>
              </div>

              {svqfParsed.issues.length > 0 && (
                <div className="max-h-56 overflow-y-auto border border-border rounded-md divide-y divide-border text-xs">
                  {svqfParsed.issues.map((iss, i) => (
                    <div key={i} className="px-3 py-2 flex items-start gap-2">
                      {iss.severity === 'error' ? (
                        <XCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                      )}
                      <span className="font-mono text-[11px] text-muted shrink-0">{iss.code}</span>
                      <span className="text-text">{iss.message}</span>
                    </div>
                  ))}
                </div>
              )}

              {svqfParsed.doc && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-text">Xem trước ({svqfParsed.doc.sections.length} phần)</h3>
                  <div className="max-h-72 overflow-y-auto border border-border rounded-md divide-y divide-border">
                    {svqfParsed.doc.sections.flatMap((sec) =>
                      sec.questions.slice(0, 30).map((q, qi) => (
                        <div key={`${sec.key}-${qi}`} className="p-3 text-xs space-y-1">
                          <div className="flex items-center justify-between text-muted">
                            <span>
                              {sec.title} · Câu {q.n ?? qi + 1} ({q.type ?? 'single'})
                            </span>
                            <span className="text-success font-semibold">Đáp án: {JSON.stringify(q.answer)}</span>
                          </div>
                          <div className="text-text">
                            <Markdown content={q.stem} compact />
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {template.output === 'svlf' && svlfParsed && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge tone="accent">{svlfParsed.headings.length} mục heading</Badge>
                <Badge tone="neutral">{svlfParsed.pages.length} trang A4</Badge>
                <Badge tone={svlfParsed.issues.some((i) => i.severity === 'error') ? 'danger' : 'success'}>
                  {svlfParsed.issues.length} lưu ý
                </Badge>
              </div>
              {svlfParsed.issues.map((iss, i) => (
                <div key={i} className="text-xs px-3 py-2 rounded-md border border-warning/40 bg-warning-soft text-warning">
                  [{iss.code}] {iss.message}
                </div>
              ))}
              <div className="p-4 bg-bg border border-border rounded-md max-h-96 overflow-y-auto">
                <Markdown content={svlfParsed.body} allowEmbeddedQuiz />
              </div>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <Button variant="secondary" onClick={() => setStep('paste')}>
              <ArrowLeft className="w-4 h-4" /> Sửa nội dung dán
            </Button>
            <Button
              variant="primary"
              disabled={template.output === 'svqf' ? !svqfParsed?.doc || svqfParsed.errorCount > 0 : !svlfParsed?.body}
              onClick={() => setStep('save')}
            >
              Tiếp tục lưu <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 6: Save */}
      {step === 'save' && (
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4 max-w-2xl">
          <h2 className="font-semibold text-base text-text flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-success" /> Lưu vào StudyVault
          </h2>

          <label className="block text-sm">
            <span className="text-xs text-muted block mb-1">Không gian đích</span>
            <select
              value={targetSpaceId}
              onChange={(e) => {
                setTargetSpaceId(e.target.value);
                setTargetItemId('');
              }}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
            >
              {vault.spaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {isImageIcon(s.icon) ? s.title : `${s.icon} ${s.title}`}
                </option>
              ))}
            </select>
          </label>

          {template.output === 'svqf' && (
            <div className="space-y-2 text-sm">
              <span className="text-xs text-muted block">Chế độ lưu</span>
              <div className="flex flex-wrap gap-3">
                {([
                  ['new', 'Tạo quiz mới'],
                  ['append', 'Thêm vào quiz có sẵn'],
                  ['replace', 'Thay thế toàn bộ quiz'],
                ] as const).map(([m, label]) => (
                  <label key={m} className="flex items-center gap-1.5 cursor-pointer">
                    <input type="radio" name="saveMode" checked={saveMode === m} onChange={() => setSaveMode(m)} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {template.output === 'svqf' && saveMode !== 'new' ? (
            <label className="block text-sm">
              <span className="text-xs text-muted block mb-1">Chọn quiz đích</span>
              <select
                value={targetItemId}
                onChange={(e) => setTargetItemId(e.target.value)}
                className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
              >
                <option value="">— Chọn quiz —</option>
                {spaceQuizItems.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.title}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className="block text-sm">
              <span className="text-xs text-muted block mb-1">Tiêu đề mục mới</span>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={
                  (template.output === 'svqf' ? svqfParsed?.doc?.title : svlfParsed?.frontMatter?.title) ||
                  'Nhập tiêu đề…'
                }
                className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
              />
            </label>
          )}

          <div className="flex justify-between pt-2">
            <Button variant="secondary" onClick={() => setStep('check')}>
              <ArrowLeft className="w-4 h-4" /> Quay lại
            </Button>
            <Button variant="primary" onClick={handleSave}>
              <Save className="w-4 h-4" /> Lưu & mở xem ngay
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
