import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ArrowRight, Bot, Check, Copy, Download } from 'lucide-react';
import { buildInstructionsMarkdown, PROMPT_TEMPLATES } from '../ai/templates';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';

export const AgentOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { notify } = useNotify();
  const [selectedId, setSelectedId] = useState(() => {
    const tid = searchParams.get('template');
    return PROMPT_TEMPLATES.some((t) => t.id === tid) ? tid! : PROMPT_TEMPLATES[0].id;
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tid = searchParams.get('template');
    if (tid && PROMPT_TEMPLATES.some((t) => t.id === tid)) {
      setSelectedId(tid);
    }
  }, [searchParams]);

  const selected = PROMPT_TEMPLATES.find((t) => t.id === selectedId) ?? PROMPT_TEMPLATES[0];
  const prompt = useMemo(() => selected.render(), [selected]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(prompt);
    setCopied(true);
    notify('Đã sao chép prompt!', 'success');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadInstructions = () => {
    const md = buildInstructionsMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studyvault-ai-instructions.md';
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã tải studyvault-ai-instructions.md', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-text flex items-center gap-2">
            <Bot className="w-6 h-6 text-accent" /> Hướng dẫn AI của bạn
          </h1>
          <p className="text-sm text-muted mt-1">
            Dùng chính trợ lý AI bạn đang có (Claude, ChatGPT, Gemini…) để biên soạn nội dung chuẩn StudyVault.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleDownloadInstructions}>
          <Download className="w-4 h-4" /> Tải hướng dẫn chung (.md)
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-5 items-start">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-muted mb-1">1. Chọn việc bạn muốn AI làm</div>
          {PROMPT_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                tpl.id === selected.id
                  ? 'bg-accent-soft border-accent text-accent-text'
                  : 'bg-surface border-border text-text hover:bg-surface-2'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{tpl.title}</span>
                <Badge tone="neutral">{tpl.output.toUpperCase()}</Badge>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-base text-text">{selected.title}</h2>
              <p className="text-xs text-muted mt-0.5">{selected.attachHint}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="primary" size="sm" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Đã copy ✓' : 'Copy prompt'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate(`/import?template=${selected.id}&step=paste`)}
              >
                Dán kết quả <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <pre className="p-4 bg-bg border border-border rounded-md text-xs font-mono whitespace-pre-wrap max-h-[420px] overflow-y-auto text-text">
            {prompt}
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
            {[
              ['Bước 1', 'Mở cuộc trò chuyện mới với AI bạn hay dùng.'],
              ['Bước 2', 'Đính kèm tài liệu gốc (PDF, ảnh, Word, slide).'],
              ['Bước 3', 'Dán prompt ở trên và gửi. Dài thì nhắn "tiếp".'],
              ['Bước 4', 'Bấm "Dán kết quả" để kiểm tra và lưu vào web.'],
            ].map(([title, desc]) => (
              <div key={title} className="p-3 bg-bg border border-border rounded-md">
                <div className="font-semibold text-text">{title}</div>
                <div className="text-muted mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
