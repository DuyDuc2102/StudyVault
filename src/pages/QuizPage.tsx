import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  Flag,
  Grid,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Markdown } from '../components/Markdown';
import { Badge, EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CommandPalette, type CommandItem } from '../components/ui/CommandPalette';
import { Modal } from '../components/ui/Modal';
import { useNotify } from '../components/ui/Toast';
import {
  computeQuizStats,
  formatAnswerChoices,
  formatCorrectAnswer,
  formatDuration,
  gradeQuestion,
  indexToLetter,
  isAnswered,
  normalizeText,
} from '../lib/text';
import { useVaultStore } from '../store/useVaultStore';
import type { QuizMode, QuizQuestion, QuizSession, UserAnswer } from '../types/studyvault';

type ViewMode = 'setup' | 'play' | 'result' | 'answers';

function getModeLabel(m: QuizMode): string {
  if (m === 'exam') return 'Thi thử';
  if (m === 'review') return 'Làm xong mới chấm';
  return 'Luyện tập';
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizPage: React.FC = () => {
  const { spaceSlug, itemSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { vault, progress, recordAttempt, saveSession, clearSession, pushRecent } = useVaultStore();
  const { notify } = useNotify();

  const space = vault.spaces.find((s) => s.slug === spaceSlug);
  const item = space ? vault.items.find((i) => i.spaceId === space.id && i.slug === itemSlug && i.type === 'quiz') : undefined;
  const quiz = item?.quiz;

  const viewParam = (searchParams.get('view') as ViewMode | null) ?? 'setup';
  const [view, setViewState] = useState<ViewMode>(viewParam);

  const setView = useCallback(
    (v: ViewMode) => {
      setViewState(v);
      const next = new URLSearchParams(searchParams);
      if (v === 'setup') next.delete('view');
      else next.set('view', v);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  useEffect(() => {
    if (space && item) {
      pushRecent({
        spaceSlug: space.slug,
        itemSlug: item.slug,
        title: item.title,
        type: item.type,
        spaceTitle: space.title,
      });
    }
  }, [space?.id, item?.id]);

  // Flat question lookup
  const allQuestions = useMemo(() => {
    if (!quiz) return [] as Array<{ q: QuizQuestion; sectionKey: string; sectionTitle: string }>;
    const out: Array<{ q: QuizQuestion; sectionKey: string; sectionTitle: string }> = [];
    for (const sec of quiz.sections) {
      for (const q of sec.questions) {
        out.push({ q, sectionKey: sec.key, sectionTitle: sec.title });
      }
    }
    return out;
  }, [quiz]);

  const questionMap = useMemo(() => {
    const m = new Map<string, { q: QuizQuestion; sectionKey: string; sectionTitle: string }>();
    for (const entry of allQuestions) m.set(entry.q.id, entry);
    return m;
  }, [allQuestions]);

  // Setup state
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [mode, setMode] = useState<QuizMode>('practice');
  const [limitCount, setLimitCount] = useState<number>(0); // 0 = all
  const [rangeFrom, setRangeFrom] = useState<string>('');
  const [rangeTo, setRangeTo] = useState<string>('');
  const [shuffleQs, setShuffleQs] = useState(false);
  const [shuffleOpts, setShuffleOpts] = useState(false);
  const [timeMinutes, setTimeMinutes] = useState<number>(15);

  useEffect(() => {
    if (quiz) {
      setSelectedSections(quiz.sections.map((s) => s.key));
      setTimeMinutes(quiz.settings.defaultTimeMinutes || 15);
      if (quiz.settings.modes === 'practice') setMode('practice');
      else if (quiz.settings.modes === 'exam') setMode('exam');
    }
  }, [quiz?.sections.length, item?.id]);

  // Active session state
  const savedSession = item ? progress.sessions[item.id] : undefined;
  const [session, setSession] = useState<QuizSession | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Result state
  const [lastResult, setLastResult] = useState<{
    session: QuizSession;
    correct: number;
    wrong: number;
    skipped: number;
    durationSec: number;
    reviewFilter: 'all' | 'wrong' | 'skipped' | 'correct';
  } | null>(null);

  // Answer bank state
  const [bankMode, setBankMode] = useState<'full' | 'key' | 'flash'>('full');
  const [bankSearch, setBankSearch] = useState('');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  // Timer tick during play
  useEffect(() => {
    if (view !== 'play' || !session) return;
    const id = window.setInterval(() => {
      const e = session.elapsedBeforePauseSec + Math.floor((Date.now() - session.startedAt) / 1000);
      setElapsedSec(e);
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, session]);

  const finishQuiz = useCallback(
    (activeSession: QuizSession) => {
      if (!space || !item) return;
      let correct = 0;
      let wrong = 0;
      let skipped = 0;
      const wrongIds: string[] = [];
      for (const qid of activeSession.questionIds) {
        const entry = questionMap.get(qid);
        if (!entry) continue;
        const g = gradeQuestion(entry.q, activeSession.answers[qid]);
        if (g === 'correct') correct += 1;
        else if (g === 'wrong') {
          wrong += 1;
          wrongIds.push(qid);
        } else {
          skipped += 1;
          wrongIds.push(qid);
        }
      }
      const total = activeSession.questionIds.length;
      const durationSec =
        activeSession.elapsedBeforePauseSec + Math.floor((Date.now() - activeSession.startedAt) / 1000);

      recordAttempt({
        itemId: item.id,
        spaceId: space.id,
        mode: activeSession.mode,
        sectionKeys: activeSession.sectionKeys,
        totalQuestions: total,
        correctCount: correct,
        wrongCount: wrong,
        skippedCount: skipped,
        durationSec,
        scorePercent: total > 0 ? Math.round((correct / total) * 100) : 0,
        wrongQuestionIds: wrongIds,
      });

      setLastResult({
        session: activeSession,
        correct,
        wrong,
        skipped,
        durationSec,
        reviewFilter:
          activeSession.mode === 'review' ? (wrong > 0 ? 'wrong' : skipped > 0 ? 'skipped' : 'all') : 'all',
      });
      setSession(null);
      setView('result');
    },
    [space, item, questionMap, recordAttempt, setView]
  );

  // Auto-submit exam when timer reaches 0
  useEffect(() => {
    if (view !== 'play' || !session || session.mode !== 'exam' || session.timeLimitSec <= 0) return;
    if (elapsedSec >= session.timeLimitSec) {
      notify('Hết giờ! Hệ thống đã tự động nộp bài.', 'warning');
      finishQuiz(session);
    }
  }, [elapsedSec, session, view, finishQuiz, notify]);

  // Persist active session
  useEffect(() => {
    if (session && view === 'play') {
      saveSession(session);
    }
  }, [session, view, saveSession]);

  const startNewQuiz = (opts?: { questionIds?: string[]; forceMode?: QuizMode }) => {
    if (!item || !quiz) return;
    let pool = opts?.questionIds
      ? opts.questionIds.map((id) => questionMap.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x))
      : allQuestions.filter((entry) => selectedSections.includes(entry.sectionKey));

    if (!opts?.questionIds && selectedSections.length === 1) {
      const fromNum = rangeFrom.trim() ? Number(rangeFrom) : null;
      const toNum = rangeTo.trim() ? Number(rangeTo) : null;
      if (fromNum !== null && Number.isFinite(fromNum)) {
        pool = pool.filter((e) => e.q.n >= fromNum);
      }
      if (toNum !== null && Number.isFinite(toNum)) {
        pool = pool.filter((e) => e.q.n <= toNum);
      }
    }

    if (pool.length === 0) {
      notify('Hãy chọn ít nhất 1 phần có câu hỏi trong khoảng đã chọn.', 'warning');
      return;
    }

    if (!opts?.questionIds && shuffleQs) {
      pool = shuffleArray(pool);
    }
    if (!opts?.questionIds && limitCount > 0 && limitCount < pool.length) {
      pool = pool.slice(0, limitCount);
    }

    const optionOrders: Record<string, string[]> = {};
    for (const entry of pool) {
      if ((entry.q.type === 'single' || entry.q.type === 'multiple') && entry.q.options) {
        const ids = entry.q.options.map((o) => o.id);
        optionOrders[entry.q.id] = shuffleOpts && !entry.q.lockOptions ? shuffleArray(ids) : ids;
      }
    }

    const activeMode = opts?.forceMode ?? mode;
    const nextSession: QuizSession = {
      itemId: item.id,
      mode: activeMode,
      sectionKeys: selectedSections,
      questionIds: pool.map((e) => e.q.id),
      optionOrders,
      answers: {},
      flagged: [],
      currentIndex: 0,
      startedAt: Date.now(),
      timeLimitSec: activeMode === 'exam' ? Math.max(1, timeMinutes) * 60 : 0,
      elapsedBeforePauseSec: 0,
      revealedIds: [],
    };
    setSession(nextSession);
    setElapsedSec(0);
    setView('play');
  };

  const resumeSaved = () => {
    if (!savedSession) return;
    setSession({ ...savedSession, startedAt: Date.now() });
    setElapsedSec(savedSession.elapsedBeforePauseSec);
    setView('play');
  };

  const setAnswer = useCallback(
    (qid: string, ans: UserAnswer, revealNow = false) => {
      setSession((prev) => {
        if (!prev) return prev;
        const nextRev =
          revealNow && !prev.revealedIds.includes(qid) ? [...prev.revealedIds, qid] : prev.revealedIds;
        return {
          ...prev,
          answers: { ...prev.answers, [qid]: ans },
          revealedIds: nextRev,
        };
      });
    },
    []
  );

  const toggleFlag = (qid: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      const flagged = prev.flagged.includes(qid)
        ? prev.flagged.filter((x) => x !== qid)
        : [...prev.flagged, qid];
      return { ...prev, flagged };
    });
  };

  // Keyboard shortcuts during play & Ctrl+K globally on quiz page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(true);
        return;
      }
      if (view !== 'play' || !session) return;
      if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        if (e.key === 'Enter' && !e.shiftKey && tag !== 'select') {
          e.preventDefault();
          setSession((prev) =>
            prev ? { ...prev, currentIndex: Math.min(prev.questionIds.length - 1, prev.currentIndex + 1) } : prev
          );
        }
        return;
      }

      const curId = session.questionIds[session.currentIndex];
      const entry = curId ? questionMap.get(curId) : undefined;
      if (!entry) return;

      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        setSession((prev) =>
          prev ? { ...prev, currentIndex: Math.min(prev.questionIds.length - 1, prev.currentIndex + 1) } : prev
        );
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSession((prev) => (prev ? { ...prev, currentIndex: Math.max(0, prev.currentIndex - 1) } : prev));
        return;
      }

      const keyMap: Record<string, number> = {
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        a: 0,
        b: 1,
        c: 2,
        d: 3,
      };
      const codeMap: Record<string, number> = {
        Digit1: 0,
        Digit2: 1,
        Digit3: 2,
        Digit4: 3,
        Numpad1: 0,
        Numpad2: 1,
        Numpad3: 2,
        Numpad4: 3,
      };
      const idx = keyMap[e.key.toLowerCase()] ?? codeMap[e.code];
      if (idx === undefined) return;

      if (entry.q.type === 'single' && entry.q.options) {
        const order = session.optionOrders[entry.q.id] ?? entry.q.options.map((o) => o.id);
        const optId = order[idx];
        if (optId) {
          e.preventDefault();
          setAnswer(entry.q.id, optId, session.mode === 'practice');
        }
      } else if (entry.q.type === 'multiple' && entry.q.options) {
        const order = session.optionOrders[entry.q.id] ?? entry.q.options.map((o) => o.id);
        const optId = order[idx];
        if (optId) {
          e.preventDefault();
          const curAns = session.answers[entry.q.id];
          const prev = Array.isArray(curAns) ? curAns : [];
          const next = prev.includes(optId) ? prev.filter((x) => x !== optId) : [...prev, optId];
          setAnswer(entry.q.id, next, false);
        }
      } else if (entry.q.type === 'true_false' && (idx === 0 || idx === 1)) {
        e.preventDefault();
        setAnswer(entry.q.id, idx === 0, session.mode === 'practice');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, session, questionMap, setAnswer]);

  const commandItems = useMemo<CommandItem[]>(() => {
    return allQuestions.map((entry, idx) => ({
      id: entry.q.id,
      label: `Câu ${entry.q.n}: ${entry.q.stem.replace(/[*_`#$]/g, '').slice(0, 90)}`,
      subtitle: entry.sectionTitle,
      meta: `#${idx + 1}`,
      onSelect: () => {
        if (view === 'play' && session) {
          const pos = session.questionIds.indexOf(entry.q.id);
          if (pos >= 0) setSession({ ...session, currentIndex: pos });
        } else {
          setView('answers');
          setBankSearch(entry.q.stem.slice(0, 20));
        }
      },
    }));
  }, [allQuestions, view, session, setView]);

  if (!space || !item || !quiz) {
    return (
      <EmptyState
        title="Không tìm thấy quiz"
        action={
          <Button variant="primary" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" /> Về trang chủ
          </Button>
        }
      />
    );
  }

  const wrongIds = progress.wrongBank[item.id] ?? [];

  // ----------------- VIEW: SETUP -----------------
  if (view === 'setup') {
    const baseSelected = allQuestions.filter((e) => selectedSections.includes(e.sectionKey));
    const singleSection = selectedSections.length === 1;
    const fromNum = singleSection && rangeFrom.trim() ? Number(rangeFrom) : null;
    const toNum = singleSection && rangeTo.trim() ? Number(rangeTo) : null;
    const selectedCount = baseSelected.filter((e) => {
      if (fromNum !== null && Number.isFinite(fromNum) && e.q.n < fromNum) return false;
      if (toNum !== null && Number.isFinite(toNum) && e.q.n > toNum) return false;
      return true;
    }).length;
    const singleSecMax = singleSection ? Math.max(1, ...baseSelected.map((e) => e.q.n)) : 1;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link to={`/s/${space.slug}`} className="inline-flex items-center gap-1 text-xs text-muted hover:text-text mb-1">
              <ArrowLeft className="w-3.5 h-3.5" /> {space.title}
            </Link>
            <h1 className="text-xl sm:text-2xl font-semibold text-text">{item.title}</h1>
            {item.summary && <p className="text-sm text-muted mt-0.5">{item.summary}</p>}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate(`/manage/quiz/${item.id}`)}>
              <Edit3 className="w-4 h-4" /> Soạn câu
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setView('answers')}>
              <BookOpenCheck className="w-4 h-4" /> Kho đáp án
            </Button>
          </div>
        </div>

        {savedSession && (
          <div className="p-4 bg-accent-soft border border-accent/30 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-sm text-accent-text">Bạn có bài làm dở ({getModeLabel(savedSession.mode)})</div>
              <div className="text-xs text-muted mt-0.5">
                Đã trả lời {Object.keys(savedSession.answers).length}/{savedSession.questionIds.length} câu
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => clearSession(item.id)}>
                Bỏ bài dở
              </Button>
              <Button variant="primary" size="sm" onClick={resumeSaved}>
                <Play className="w-4 h-4" /> Tiếp tục
              </Button>
            </div>
          </div>
        )}

        <div className="bg-surface border border-border rounded-lg p-4 sm:p-6 space-y-6">
          {/* 1. Sections */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-semibold text-text">① Chọn phần ôn tập ({selectedCount} câu)</h2>
              <button
                type="button"
                className="text-xs text-accent hover:underline cursor-pointer"
                onClick={() =>
                  setSelectedSections(
                    selectedSections.length === quiz.sections.length ? [] : quiz.sections.map((s) => s.key)
                  )
                }
              >
                {selectedSections.length === quiz.sections.length ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {quiz.sections.map((sec) => {
                const active = selectedSections.includes(sec.key);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() =>
                      setSelectedSections((prev) =>
                        prev.includes(sec.key) ? prev.filter((k) => k !== sec.key) : [...prev, sec.key]
                      )
                    }
                    className={`px-3 py-2 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-accent-soft border-accent text-accent-text'
                        : 'bg-bg border-border text-muted hover:text-text'
                    }`}
                  >
                    {sec.title} <span className="opacity-70 text-xs">({sec.questions.length})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Mode */}
          <div>
            <h2 className="text-sm font-semibold text-text mb-2.5">② Chọn chế độ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {quiz.settings.modes !== 'exam' && (
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    mode === 'practice' ? 'bg-accent-soft border-accent' : 'bg-bg border-border hover:bg-surface-2'
                  }`}
                >
                  <div className="font-semibold text-sm text-text">Luyện tập</div>
                  <div className="text-xs text-muted mt-1">Chọn xong biết ngay đúng/sai và xem giải thích.</div>
                </button>
              )}
              {quiz.settings.modes !== 'exam' && (
                <button
                  type="button"
                  onClick={() => setMode('review')}
                  className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    mode === 'review' ? 'bg-accent-soft border-accent' : 'bg-bg border-border hover:bg-surface-2'
                  }`}
                >
                  <div className="font-semibold text-sm text-text">Làm xong mới chấm</div>
                  <div className="text-xs text-muted mt-1">
                    Không giới hạn giờ, ẩn đáp án khi làm. Nộp bài xong xem tỉ lệ đúng/sai và các câu làm sai.
                  </div>
                </button>
              )}
              {quiz.settings.modes !== 'practice' && (
                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    mode === 'exam' ? 'bg-accent-soft border-accent' : 'bg-bg border-border hover:bg-surface-2'
                  }`}
                >
                  <div className="font-semibold text-sm text-text">Thi thử</div>
                  <div className="text-xs text-muted mt-1">Đếm giờ, tự nộp khi hết giờ, ẩn đáp án tới khi nộp bài.</div>
                </button>
              )}
            </div>
          </div>

          {/* 3. Options */}
          <div>
            <h2 className="text-sm font-semibold text-text mb-2.5">③ Tuỳ chỉnh</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <label className="block">
                <span className="text-xs text-muted block mb-1">Số câu hỏi</span>
                <select
                  value={limitCount}
                  onChange={(e) => setLimitCount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                >
                  <option value={0}>Tất cả ({selectedCount})</option>
                  {[10, 20, 40, 60, 100].map((n) => (
                    <option key={n} value={n}>
                      {n} câu
                    </option>
                  ))}
                </select>
              </label>

              {mode === 'exam' && (
                <label className="block">
                  <span className="text-xs text-muted block mb-1">Thời gian (phút)</span>
                  <input
                    type="number"
                    min={1}
                    max={240}
                    value={timeMinutes}
                    onChange={(e) => setTimeMinutes(Number(e.target.value) || 15)}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                  />
                </label>
              )}

              {singleSection && (
                <>
                  <label className="block">
                    <span className="text-xs text-muted block mb-1">Từ câu (tuỳ chọn)</span>
                    <input
                      type="number"
                      min={1}
                      max={singleSecMax}
                      value={rangeFrom}
                      onChange={(e) => setRangeFrom(e.target.value)}
                      placeholder="1"
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-muted block mb-1">Đến câu (tuỳ chọn)</span>
                    <input
                      type="number"
                      min={1}
                      max={singleSecMax}
                      value={rangeTo}
                      onChange={(e) => setRangeTo(e.target.value)}
                      placeholder={String(singleSecMax)}
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text"
                    />
                  </label>
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-5 mt-4 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={shuffleQs} onChange={(e) => setShuffleQs(e.target.checked)} />
                Trộn thứ tự câu
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={shuffleOpts} onChange={(e) => setShuffleOpts(e.target.checked)} />
                Trộn phương án (trừ câu khoá)
              </label>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button variant="primary" size="lg" className="flex-1" disabled={selectedCount === 0} onClick={() => startNewQuiz()}>
              <Play className="w-4 h-4" /> Bắt đầu làm bài →
            </Button>
            {wrongIds.length > 0 && (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => startNewQuiz({ questionIds: wrongIds, forceMode: 'practice' })}
              >
                <RotateCcw className="w-4 h-4" /> Làm lại {wrongIds.length} câu sai
              </Button>
            )}
          </div>
        </div>

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          title="Nhảy tới câu hỏi (Ctrl+K)"
          items={commandItems}
        />
      </div>
    );
  }

  // ----------------- VIEW: PLAY -----------------
  if (view === 'play' && session) {
    const curId = session.questionIds[session.currentIndex];
    const entry = curId ? questionMap.get(curId) : undefined;
    const q = entry?.q;
    if (!q || !entry) return null;

    const userAns = session.answers[q.id];
    const isFlagged = session.flagged.includes(q.id);
    const revealed = session.mode === 'practice' && session.revealedIds.includes(q.id);
    const grade = revealed ? gradeQuestion(q, userAns) : null;
    const answeredCount = session.questionIds.filter((id) => isAnswered(session.answers[id])).length;
    const remainingSec = session.timeLimitSec > 0 ? Math.max(0, session.timeLimitSec - elapsedSec) : elapsedSec;

    const orderedOptions =
      q.options && (q.type === 'single' || q.type === 'multiple')
        ? (session.optionOrders[q.id] ?? q.options.map((o) => o.id))
            .map((id) => q.options!.find((o) => o.id === id))
            .filter((o): o is NonNullable<typeof o> => Boolean(o))
        : [];

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 p-2.5 bg-surface border border-border rounded-lg sticky top-16 md:top-3 z-20">
          <Button variant="ghost" size="sm" onClick={() => setView('setup')}>
            <ArrowLeft className="w-4 h-4" /> Thoát
          </Button>
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="font-medium text-text">
              {session.currentIndex + 1}/{session.questionIds.length}
            </span>
            <span
              className={`inline-flex items-center gap-1 font-mono ${
                session.mode === 'exam' && remainingSec < 60 ? 'text-danger font-semibold' : 'text-muted'
              }`}
              aria-live="polite"
            >
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(remainingSec)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => setCmdOpen(true)} aria-label="Tìm câu">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setNavOpen(true)}>
              <Grid className="w-4 h-4" /> <span className="hidden sm:inline">{answeredCount}/{session.questionIds.length}</span>
            </Button>
            <Button
              variant={isFlagged ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => toggleFlag(q.id)}
              aria-label="Đánh dấu câu"
            >
              <Flag className={`w-4 h-4 ${isFlagged ? 'text-warning fill-warning' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Question card */}
        <div key={q.id} className="bg-surface border border-border rounded-lg p-5 sm:p-7 space-y-5 sv-fade-in">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-medium text-muted">
              {entry.sectionTitle} · Câu {q.n}
            </span>
            <div className="flex gap-1.5">
              {q.type === 'multiple' && <Badge tone="info">Chọn nhiều</Badge>}
              {q.type === 'true_false' && <Badge tone="info">Đúng / Sai</Badge>}
              {q.type === 'short_text' && <Badge tone="info">Điền đáp án</Badge>}
              {q.lockOptions && <Badge tone="neutral">Không trộn</Badge>}
            </div>
          </div>

          <div className="text-base sm:text-lg font-medium text-text leading-relaxed">
            <Markdown content={q.stem} compact />
          </div>

          {/* Options */}
          {(q.type === 'single' || q.type === 'multiple') && (
            <div className="space-y-2.5" role={q.type === 'single' ? 'radiogroup' : 'group'}>
              {orderedOptions.map((opt, idx) => {
                const letter = indexToLetter(idx);
                const selected =
                  q.type === 'single'
                    ? userAns === opt.id
                    : Array.isArray(userAns) && userAns.includes(opt.id);
                const isCorrectOpt =
                  q.type === 'single'
                    ? q.answer === opt.id
                    : Array.isArray(q.answer) && q.answer.includes(opt.id);

                let cls = 'bg-bg border-border hover:bg-surface-2';
                if (revealed) {
                  if (isCorrectOpt) cls = 'bg-success-soft border-success';
                  else if (selected) cls = 'bg-danger-soft border-danger';
                } else if (selected) {
                  cls = 'bg-accent-soft border-accent';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    role={q.type === 'single' ? 'radio' : 'checkbox'}
                    aria-checked={selected}
                    onClick={() => {
                      if (q.type === 'single') {
                        setAnswer(q.id, opt.id, session.mode === 'practice');
                      } else {
                        const prev = Array.isArray(userAns) ? userAns : [];
                        const next = prev.includes(opt.id) ? prev.filter((x) => x !== opt.id) : [...prev, opt.id];
                        setAnswer(q.id, next, false);
                      }
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg border flex items-start gap-3 transition-all duration-150 active:scale-[0.99] motion-reduce:active:scale-100 cursor-pointer min-h-[48px] ${cls}`}
                  >
                    <span
                      className={`w-7 h-7 ${q.type === 'multiple' ? 'rounded-md' : 'rounded-full'} border flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5 ${
                        selected ? 'bg-accent text-white border-accent' : 'border-border text-muted bg-surface'
                      }`}
                    >
                      {letter}
                    </span>
                    <div className="flex-1 text-sm sm:text-base pt-0.5">
                      <Markdown content={opt.md} compact />
                    </div>
                    {revealed && isCorrectOpt && <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-1" />}
                    {revealed && selected && !isCorrectOpt && <XCircle className="w-5 h-5 text-danger shrink-0 mt-1" />}
                  </button>
                );
              })}

              {q.type === 'multiple' && session.mode === 'practice' && !revealed && (
                <Button variant="primary" size="sm" onClick={() => setAnswer(q.id, userAns ?? [], true)}>
                  Kiểm tra đáp án
                </Button>
              )}
            </div>
          )}

          {q.type === 'true_false' && (
            <div className="grid grid-cols-2 gap-3">
              {[true, false].map((val) => {
                const selected = userAns === val;
                const correctOpt = q.answer === val;
                let cls = 'bg-bg border-border hover:bg-surface-2';
                if (revealed) {
                  if (correctOpt) cls = 'bg-success-soft border-success text-success';
                  else if (selected) cls = 'bg-danger-soft border-danger text-danger';
                } else if (selected) {
                  cls = 'bg-accent-soft border-accent text-accent-text';
                }
                return (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() => setAnswer(q.id, val, session.mode === 'practice')}
                    className={`p-4 rounded-lg border font-semibold text-base cursor-pointer min-h-[52px] transition-all duration-150 active:scale-[0.99] motion-reduce:active:scale-100 ${cls}`}
                  >
                    {val ? 'Đúng' : 'Sai'}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'short_text' && (
            <div className="space-y-3">
              <input
                type="text"
                maxLength={500}
                value={typeof userAns === 'string' ? userAns : ''}
                onChange={(e) => setAnswer(q.id, e.target.value, false)}
                placeholder="Nhập câu trả lời của bạn…"
                className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-bg border border-border rounded-md text-text"
              />
              {session.mode === 'practice' && !revealed && (
                <Button variant="primary" size="sm" onClick={() => setAnswer(q.id, userAns ?? '', true)}>
                  Kiểm tra đáp án
                </Button>
              )}
            </div>
          )}

          {/* Instant feedback in practice mode */}
          {revealed && (
            <div
              className={`p-4 rounded-lg border text-sm sv-pop-in ${
                grade === 'correct'
                  ? 'bg-success-soft border-success/40 text-success'
                  : 'bg-danger-soft border-danger/40 text-danger'
              }`}
            >
              <div className="font-semibold flex items-center gap-1.5">
                {grade === 'correct' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {grade === 'correct' ? 'Chính xác!' : `Chưa đúng · Đáp án: ${formatCorrectAnswer(q)}`}
              </div>
              {q.explanation && (
                <div className="mt-2 text-text">
                  <Markdown content={q.explanation} compact />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation footer */}
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="secondary"
            disabled={session.currentIndex === 0}
            onClick={() => setSession({ ...session, currentIndex: session.currentIndex - 1 })}
          >
            <ArrowLeft className="w-4 h-4" /> Câu trước
          </Button>
          <span className="hidden sm:inline text-xs text-muted">
            Phím tắt: 1–4 / A–D chọn · ← → chuyển · Ctrl+K tìm
          </span>
          {session.currentIndex < session.questionIds.length - 1 ? (
            <Button
              variant="primary"
              onClick={() => setSession({ ...session, currentIndex: session.currentIndex + 1 })}
            >
              Câu tiếp <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button variant="primary" onClick={() => finishQuiz(session)}>
              Nộp bài
            </Button>
          )}
        </div>

        <div className="flex justify-center pt-1">
          <Button variant="ghost" size="sm" onClick={() => finishQuiz(session)}>
            Kết thúc & Chấm điểm ({answeredCount}/{session.questionIds.length} đã trả lời)
          </Button>
        </div>

        {/* Question navigator modal */}
        <Modal open={navOpen} onClose={() => setNavOpen(false)} title={`Danh sách câu (${answeredCount}/${session.questionIds.length})`}>
          <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
            {session.questionIds.map((qid, idx) => {
              const answered = isAnswered(session.answers[qid]);
              const flg = session.flagged.includes(qid);
              const cur = idx === session.currentIndex;
              return (
                <button
                  key={qid}
                  type="button"
                  onClick={() => {
                    setSession({ ...session, currentIndex: idx });
                    setNavOpen(false);
                  }}
                  className={`relative h-10 rounded-md border text-sm font-medium cursor-pointer ${
                    cur
                      ? 'border-accent bg-accent text-white'
                      : answered
                      ? 'border-accent/40 bg-accent-soft text-accent-text'
                      : 'border-border bg-bg text-muted hover:text-text'
                  }`}
                >
                  {idx + 1}
                  {flg && <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-warning" />}
                </button>
              );
            })}
          </div>
        </Modal>

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          title="Nhảy tới câu hỏi (Ctrl+K)"
          items={commandItems}
        />
      </div>
    );
  }

  // ----------------- VIEW: RESULT -----------------
  if (view === 'result' && lastResult) {
    const stats = computeQuizStats(lastResult.correct, lastResult.wrong, lastResult.skipped);
    const total = stats.total;
    const showDetails =
      lastResult.session.mode !== 'exam' || quiz.settings.showExplanationInExam;

    const reviewRows = lastResult.session.questionIds
      .map((qid, idx) => {
        const entry = questionMap.get(qid);
        if (!entry) return null;
        const userAns = lastResult.session.answers[qid];
        const status = gradeQuestion(entry.q, userAns);
        return { idx, q: entry.q, sectionTitle: entry.sectionTitle, userAns, status };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .filter((row) => lastResult.reviewFilter === 'all' || row.status === lastResult.reviewFilter);

    const wrongQIds = lastResult.session.questionIds.filter((qid) => {
      const entry = questionMap.get(qid);
      return entry && gradeQuestion(entry.q, lastResult.session.answers[qid]) !== 'correct';
    });

    const correctWidth = total > 0 ? (lastResult.correct / total) * 100 : 0;
    const wrongWidth = total > 0 ? (lastResult.wrong / total) * 100 : 0;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-surface border border-border rounded-lg p-6 text-center space-y-4">
          <div className="flex flex-col items-center gap-1.5">
            <div className="text-sm text-muted font-medium">{item.title}</div>
            <Badge tone="info">{getModeLabel(lastResult.session.mode)}</Badge>
          </div>
          <div className="space-y-1">
            <div className="text-5xl font-semibold text-accent">{stats.correctPct}%</div>
            <div className="text-xs sm:text-sm text-muted">
              Tỉ lệ đúng <span className="text-success font-medium">{stats.correctPct}%</span> · Tỉ lệ sai{' '}
              <span className="text-danger font-medium">{stats.wrongPct}%</span>
              {lastResult.skipped > 0 && (
                <>
                  {' '}
                  · Bỏ trống <span className="font-medium text-text">{stats.skippedPct}%</span>
                </>
              )}
            </div>
          </div>

          <div
            className="h-3 w-full rounded-full overflow-hidden bg-surface-2 flex"
            role="img"
            aria-label={`Tỉ lệ đúng ${stats.correctPct}%, sai ${stats.wrongPct}%, bỏ trống ${stats.skippedPct}%`}
          >
            {correctWidth > 0 && <div className="bg-success h-full transition-all" style={{ width: `${correctWidth}%` }} />}
            {wrongWidth > 0 && <div className="bg-danger h-full transition-all" style={{ width: `${wrongWidth}%` }} />}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3 bg-success-soft rounded-md">
              <div className="text-xl font-semibold text-success">{lastResult.correct}</div>
              <div className="text-xs text-muted">Đúng · {stats.correctPct}%</div>
            </div>
            <div className="p-3 bg-danger-soft rounded-md">
              <div className="text-xl font-semibold text-danger">{lastResult.wrong}</div>
              <div className="text-xs text-muted">Sai · {stats.wrongPct}%</div>
            </div>
            <div className="p-3 bg-surface-2 rounded-md">
              <div className="text-xl font-semibold text-text">{lastResult.skipped}</div>
              <div className="text-xs text-muted">Bỏ trống · {stats.skippedPct}%</div>
            </div>
            <div className="p-3 bg-surface-2 rounded-md">
              <div className="text-xl font-semibold text-text font-mono">{formatDuration(lastResult.durationSec)}</div>
              <div className="text-xs text-muted">Thời gian</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {wrongQIds.length > 0 && (
              <Button variant="primary" onClick={() => startNewQuiz({ questionIds: wrongQIds, forceMode: 'practice' })}>
                <RotateCcw className="w-4 h-4" /> Làm lại {wrongQIds.length} câu sai
              </Button>
            )}
            <Button variant="secondary" onClick={() => startNewQuiz()}>
              Làm lại đề này
            </Button>
            <Button variant="secondary" onClick={() => setView('setup')}>
              Thiết lập khác
            </Button>
          </div>
        </div>

        {showDetails && (
          <section className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-base font-semibold text-text">Xem lại đáp án</h2>
              <div className="flex flex-wrap gap-1">
                {(['wrong', 'all', 'skipped', 'correct'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setLastResult({ ...lastResult, reviewFilter: f })}
                    className={`px-2.5 py-1 text-xs rounded-md border cursor-pointer ${
                      lastResult.reviewFilter === f
                        ? 'bg-accent-soft border-accent text-accent-text'
                        : 'bg-surface border-border text-muted'
                    }`}
                  >
                    {
                      {
                        wrong: `Sai (${lastResult.wrong})`,
                        all: `Tất cả (${total})`,
                        skipped: `Bỏ trống (${lastResult.skipped})`,
                        correct: `Đúng (${lastResult.correct})`,
                      }[f]
                    }
                  </button>
                ))}
              </div>
            </div>

            {reviewRows.length === 0 ? (
              <div
                className={`p-5 rounded-lg border text-center text-sm ${
                  lastResult.reviewFilter === 'wrong'
                    ? 'bg-success-soft border-success/30 text-success font-medium'
                    : 'bg-surface border-border text-muted'
                }`}
              >
                {lastResult.reviewFilter === 'wrong'
                  ? 'Tuyệt vời! Bạn không làm sai câu nào.'
                  : 'Không có câu hỏi nào trong mục này.'}
              </div>
            ) : (
              <div className="space-y-3">
                {reviewRows.map((row) => {
                  const optionOrder = lastResult.session.optionOrders[row.q.id];
                  const userChoices = formatAnswerChoices(row.q, row.userAns, optionOrder);
                  const correctChoices = formatAnswerChoices(row.q, row.q.answer, optionOrder);
                  const userBoxCls =
                    row.status === 'wrong'
                      ? 'bg-danger-soft text-danger border-danger/30'
                      : row.status === 'correct'
                      ? 'bg-success-soft text-success border-success/30'
                      : 'bg-surface-2 text-muted border-border';

                  return (
                    <div key={row.q.id} className="p-4 bg-surface border border-border rounded-lg space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-muted">
                          #{row.idx + 1} · {row.sectionTitle} · Câu {row.q.n}
                        </span>
                        <Badge tone={row.status === 'correct' ? 'success' : row.status === 'wrong' ? 'danger' : 'neutral'}>
                          {row.status === 'correct' ? 'Đúng' : row.status === 'wrong' ? 'Sai' : 'Bỏ trống'}
                        </Badge>
                      </div>
                      <div className="text-sm font-medium text-text">
                        <Markdown content={row.q.stem} compact />
                      </div>
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <div className={`px-3 py-2 rounded-md border ${userBoxCls}`}>
                          <div className="font-semibold mb-0.5">Bạn chọn</div>
                          {userChoices.length === 0 ? (
                            <span>Bỏ trống</span>
                          ) : (
                            <div className="space-y-1">
                              {userChoices.map((c, i) => (
                                <div key={i} className="flex items-start gap-1.5">
                                  {c.letter && <span className="font-semibold shrink-0">{c.letter}.</span>}
                                  <span className="flex-1">
                                    <Markdown content={c.text} compact />
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="px-3 py-2 rounded-md border bg-success-soft text-success border-success/30">
                          <div className="font-semibold mb-0.5">Đáp án đúng</div>
                          {correctChoices.length === 0 ? (
                            <span>{formatCorrectAnswer(row.q)}</span>
                          ) : (
                            <div className="space-y-1">
                              {correctChoices.map((c, i) => (
                                <div key={i} className="flex items-start gap-1.5">
                                  {c.letter && <span className="font-semibold shrink-0">{c.letter}.</span>}
                                  <span className="flex-1">
                                    <Markdown content={c.text} compact />
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      {row.q.explanation && (
                        <div className="text-xs text-muted pt-2 border-t border-border">
                          <Markdown content={row.q.explanation} compact />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    );
  }

  // ----------------- VIEW: ANSWER BANK -----------------
  const filteredBank = allQuestions.filter((entry) => {
    const q = normalizeText(bankSearch);
    if (!q) return true;
    const opts = entry.q.options?.map((o) => o.md).join(' ') ?? '';
    return normalizeText(`${entry.q.stem} ${opts} ${entry.q.explanation ?? ''}`).includes(q);
  });

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Button variant="ghost" size="sm" onClick={() => setView('setup')} className="mb-1 -ml-2">
            <ArrowLeft className="w-4 h-4" /> Quay lại thiết lập
          </Button>
          <h1 className="text-xl font-semibold text-text">Kho đáp án · {item.title}</h1>
        </div>
        <div className="flex gap-1.5">
          {([
            ['full', 'Đầy đủ'],
            ['key', 'Chỉ đáp án'],
            ['flash', 'Thẻ lật'],
          ] as const).map(([m, label]) => (
            <Button key={m} variant={bankMode === m ? 'primary' : 'secondary'} size="sm" onClick={() => setBankMode(m)}>
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={bankSearch}
          onChange={(e) => setBankSearch(e.target.value)}
          placeholder="Tìm kiếm câu hỏi không dấu…"
          className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-md text-text"
        />
      </div>

      {filteredBank.length === 0 ? (
        <EmptyState icon={<Sparkles className="w-8 h-8" />} title="Không tìm thấy câu hỏi nào" />
      ) : (
        <div className="space-y-3">
          {filteredBank.map((entry) => {
            const q = entry.q;
            const flipped = Boolean(flippedIds[q.id]);
            return (
              <div key={q.id} className="p-4 bg-surface border border-border rounded-lg space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span>
                    {entry.sectionTitle} · Câu {q.n}
                  </span>
                  {bankMode === 'flash' && (
                    <button
                      type="button"
                      onClick={() => setFlippedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="inline-flex items-center gap-1 text-accent hover:underline cursor-pointer"
                    >
                      {flipped ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {flipped ? 'Ẩn đáp án' : 'Xem đáp án'}
                    </button>
                  )}
                </div>
                <div className="text-sm font-medium text-text">
                  <Markdown content={q.stem} compact />
                </div>
                {bankMode === 'full' && q.options && (
                  <ul className="space-y-1 text-sm pl-1">
                    {q.options.map((o, idx) => {
                      const isRight =
                        q.type === 'single'
                          ? q.answer === o.id
                          : Array.isArray(q.answer) && q.answer.includes(o.id);
                      return (
                        <li
                          key={o.id}
                          className={`flex items-start gap-2 px-2.5 py-1.5 rounded ${
                            isRight ? 'bg-success-soft text-success font-medium' : 'text-muted'
                          }`}
                        >
                          <span className="font-semibold">{indexToLetter(idx)}.</span>
                          <span className="flex-1">
                            <Markdown content={o.md} compact />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {(bankMode !== 'flash' || flipped) && (
                  <div className="pt-2 border-t border-border text-xs space-y-1">
                    <div className="text-success font-semibold">Đáp án: {formatCorrectAnswer(q)}</div>
                    {q.explanation && (
                      <div className="text-muted">
                        <Markdown content={q.explanation} compact />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        title="Nhảy tới câu hỏi (Ctrl+K)"
        items={commandItems}
      />
    </div>
  );
};
