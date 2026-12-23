import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, Download, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import { EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';
import { quizToSvqfDoc } from '../formats/svqf';
import { indexToLetter, randomId } from '../lib/text';
import { useVaultStore } from '../store/useVaultStore';
import type { QuestionType, QuizQuestion } from '../types/studyvault';

export const QuizEditorPage: React.FC = () => {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const { vault, updateItemQuiz } = useVaultStore();
  const { notify } = useNotify();

  const item = vault.items.find((i) => i.id === itemId && i.type === 'quiz');
  const space = item ? vault.spaces.find((s) => s.id === item.spaceId) : undefined;
  const quiz = item?.quiz;

  const [activeSecId, setActiveSecId] = useState(quiz?.sections[0]?.id ?? '');
  const [editingQ, setEditingQ] = useState<QuizQuestion | null>(null);

  if (!item || !space || !quiz) {
    return (
      <EmptyState
        title="Không tìm thấy quiz"
        action={<Button variant="primary" onClick={() => navigate('/manage')}>Về trang quản lý</Button>}
      />
    );
  }

  const activeSec = quiz.sections.find((s) => s.id === activeSecId) ?? quiz.sections[0];

  const handleExportSvqf = () => {
    const doc = quizToSvqfDoc(item.title, quiz);
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.slug}.svqf.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất file SVQF JSON.', 'success');
  };

  const addSection = () => {
    const idx = quiz.sections.length + 1;
    const sec = { id: randomId('sec'), key: `p${idx}`, title: `Phần ${idx}`, questions: [] };
    updateItemQuiz(item.id, { ...quiz, sections: [...quiz.sections, sec] });
    setActiveSecId(sec.id);
  };

  const startNewQuestion = (type: QuestionType = 'single') => {
    const nextN = (activeSec?.questions.length ?? 0) + 1;
    const base: QuizQuestion =
      type === 'true_false'
        ? { id: randomId('q'), n: nextN, type, stem: '', answer: true }
        : type === 'short_text'
        ? { id: randomId('q'), n: nextN, type, stem: '', answer: [''] }
        : {
            id: randomId('q'),
            n: nextN,
            type,
            stem: '',
            options: [
              { id: 'a', md: '' },
              { id: 'b', md: '' },
              { id: 'c', md: '' },
              { id: 'd', md: '' },
            ],
            answer: type === 'single' ? 'a' : ['a'],
          };
    setEditingQ(base);
  };

  const saveQuestion = () => {
    if (!activeSec || !editingQ || !editingQ.stem.trim()) {
      notify('Vui lòng nhập nội dung đề câu hỏi.', 'warning');
      return;
    }
    const exists = activeSec.questions.some((q) => q.id === editingQ.id);
    const nextQuestions = exists
      ? activeSec.questions.map((q) => (q.id === editingQ.id ? editingQ : q))
      : [...activeSec.questions, editingQ];
    updateItemQuiz(item.id, {
      ...quiz,
      sections: quiz.sections.map((s) => (s.id === activeSec.id ? { ...s, questions: nextQuestions } : s)),
    });
    setEditingQ(null);
    notify('Đã lưu câu hỏi.', 'success');
  };

  const removeQuestion = (qId: string) => {
    if (!activeSec) return;
    updateItemQuiz(item.id, {
      ...quiz,
      sections: quiz.sections.map((s) =>
        s.id === activeSec.id ? { ...s, questions: s.questions.filter((q) => q.id !== qId) } : s
      ),
    });
    if (editingQ?.id === qId) setEditingQ(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
        <div>
          <Link to={`/manage?space=${space.id}`} className="inline-flex items-center gap-1 text-xs text-muted hover:text-text">
            <ArrowLeft className="w-3.5 h-3.5" /> {space.title}
          </Link>
          <h1 className="text-xl font-semibold text-text">Soạn quiz · {item.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={handleExportSvqf}>
            <Download className="w-4 h-4" /> Xuất SVQF
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate(`/import?space=${space.id}&item=${item.id}`)}>
            <Sparkles className="w-4 h-4" /> Nhập bằng AI
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[14rem_1fr_24rem] gap-4 items-start">
        {/* Sections */}
        <div className="bg-surface border border-border rounded-lg overflow-hidden">
          <div className="px-3 py-2 bg-surface-2 border-b border-border flex items-center justify-between">
            <span className="text-xs font-semibold text-muted">Phần</span>
            <button type="button" onClick={addSection} className="text-xs text-accent hover:underline cursor-pointer">
              + Thêm
            </button>
          </div>
          <div className="divide-y divide-border">
            {quiz.sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveSecId(s.id);
                  setEditingQ(null);
                }}
                className={`w-full text-left px-3 py-2.5 text-sm cursor-pointer ${
                  s.id === activeSec?.id ? 'bg-accent-soft text-accent-text font-medium' : 'hover:bg-surface-2/60'
                }`}
              >
                <div className="truncate">{s.title}</div>
                <div className="text-[11px] text-muted">{s.questions.length} câu</div>
              </button>
            ))}
          </div>
        </div>

        {/* Questions list */}
        <div className="bg-surface border border-border rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 bg-surface-2 border-b border-border flex items-center justify-between gap-2 flex-wrap">
            <span className="text-sm font-semibold text-text">
              {activeSec?.title} ({activeSec?.questions.length ?? 0} câu)
            </span>
            <Button variant="primary" size="sm" onClick={() => startNewQuestion('single')}>
              <Plus className="w-3.5 h-3.5" /> Thêm câu
            </Button>
          </div>
          <div className="divide-y divide-border max-h-[65vh] overflow-y-auto">
            {(activeSec?.questions ?? []).length === 0 ? (
              <div className="p-8 text-center text-sm text-muted">Phần này chưa có câu hỏi.</div>
            ) : (
              activeSec!.questions.map((q) => (
                <div
                  key={q.id}
                  onClick={() => setEditingQ(q)}
                  className={`px-4 py-3 flex items-start justify-between gap-3 cursor-pointer hover:bg-surface-2/60 ${
                    editingQ?.id === q.id ? 'bg-accent-soft/50' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs text-muted">Câu {q.n} · {q.type}</div>
                    <div className="text-sm text-text line-clamp-2 mt-0.5">{q.stem}</div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeQuestion(q.id);
                    }}
                    className="p-1 text-muted hover:text-danger cursor-pointer"
                    aria-label="Xoá câu"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Editor panel */}
        <div className="bg-surface border border-border rounded-lg p-4 space-y-3 text-sm">
          {!editingQ ? (
            <div className="py-10 text-center text-xs text-muted">
              Chọn một câu để sửa hoặc bấm "+ Thêm câu".
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-text">Câu {editingQ.n}</h2>
                <select
                  value={editingQ.type}
                  onChange={(e) => startNewQuestion(e.target.value as QuestionType)}
                  className="px-2 py-1 text-xs bg-bg border border-border rounded"
                >
                  <option value="single">Chọn một</option>
                  <option value="multiple">Chọn nhiều</option>
                  <option value="true_false">Đúng / Sai</option>
                  <option value="short_text">Điền ngắn</option>
                </select>
              </div>
              <label className="block">
                <span className="text-xs text-muted block mb-1">Đề bài (Markdown / KaTeX)</span>
                <textarea
                  rows={3}
                  value={editingQ.stem}
                  onChange={(e) => setEditingQ({ ...editingQ, stem: e.target.value })}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md"
                />
              </label>

              {(editingQ.type === 'single' || editingQ.type === 'multiple') && (
                <div className="space-y-2">
                  <span className="text-xs text-muted block">Phương án (tích ô bên trái là đáp án đúng)</span>
                  {(editingQ.options ?? []).map((opt, idx) => {
                    const checked =
                      editingQ.type === 'single'
                        ? editingQ.answer === opt.id
                        : Array.isArray(editingQ.answer) && editingQ.answer.includes(opt.id);
                    return (
                      <div key={opt.id} className="flex items-center gap-2">
                        <input
                          type={editingQ.type === 'single' ? 'radio' : 'checkbox'}
                          checked={checked}
                          onChange={() => {
                            if (editingQ.type === 'single') {
                              setEditingQ({ ...editingQ, answer: opt.id });
                            } else {
                              const prev = Array.isArray(editingQ.answer) ? editingQ.answer : [];
                              const next = prev.includes(opt.id)
                                ? prev.filter((x) => x !== opt.id)
                                : [...prev, opt.id];
                              setEditingQ({ ...editingQ, answer: next });
                            }
                          }}
                        />
                        <span className="text-xs font-semibold w-4">{indexToLetter(idx)}</span>
                        <input
                          value={opt.md}
                          onChange={(e) =>
                            setEditingQ({
                              ...editingQ,
                              options: (editingQ.options ?? []).map((o) =>
                                o.id === opt.id ? { ...o, md: e.target.value } : o
                              ),
                            })
                          }
                          className="flex-1 px-2.5 py-1.5 text-xs bg-bg border border-border rounded"
                        />
                      </div>
                    );
                  })}
                  <label className="flex items-center gap-2 text-xs pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingQ.lockOptions)}
                      onChange={(e) => setEditingQ({ ...editingQ, lockOptions: e.target.checked })}
                    />
                    Khoá thứ tự phương án (lockOptions)
                  </label>
                </div>
              )}

              {editingQ.type === 'true_false' && (
                <div className="flex gap-4 text-sm">
                  {[true, false].map((v) => (
                    <label key={String(v)} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        checked={editingQ.answer === v}
                        onChange={() => setEditingQ({ ...editingQ, answer: v })}
                      />
                      {v ? 'Đúng' : 'Sai'}
                    </label>
                  ))}
                </div>
              )}

              {editingQ.type === 'short_text' && (
                <label className="block">
                  <span className="text-xs text-muted block mb-1">Đáp án chấp nhận (cách nhau bằng dấu |)</span>
                  <input
                    value={Array.isArray(editingQ.answer) ? editingQ.answer.join(' | ') : ''}
                    onChange={(e) =>
                      setEditingQ({
                        ...editingQ,
                        answer: e.target.value.split('|').map((s) => s.trim()),
                      })
                    }
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-xs text-muted block mb-1">Giải thích (tuỳ chọn)</span>
                <textarea
                  rows={2}
                  value={editingQ.explanation ?? ''}
                  onChange={(e) => setEditingQ({ ...editingQ, explanation: e.target.value })}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md"
                />
              </label>

              <Button variant="primary" className="w-full" onClick={saveQuestion}>
                <Save className="w-4 h-4" /> Lưu câu hỏi
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
