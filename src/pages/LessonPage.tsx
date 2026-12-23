import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft,
  BookOpen,
  Edit3,
  Eye,
  FileText,
  List,
  Printer,
  Save,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import { Markdown } from '../components/Markdown';
import { EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useNotify } from '../components/ui/Toast';
import { extractHeadings, splitLessonPages } from '../formats/svlf';
import { useVaultStore } from '../store/useVaultStore';

export const LessonPage: React.FC = () => {
  const { spaceSlug, itemSlug } = useParams();
  const navigate = useNavigate();
  const { vault, updateItem, pushRecent } = useVaultStore();
  const { notify } = useNotify();

  const space = vault.spaces.find((s) => s.slug === spaceSlug);
  const item = space ? vault.items.find((i) => i.spaceId === space.id && i.slug === itemSlug && i.type === 'lesson') : undefined;
  const lesson = item?.lesson;

  const [paged, setPaged] = useState(lesson?.layout === 'paged');
  const [fontSize, setFontSize] = useState<number>(16);
  const [tocOpen, setTocOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(lesson?.markdown ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (lesson) {
      setDraft(lesson.markdown);
      setPaged(lesson.layout === 'paged');
    }
  }, [item?.id]);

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

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) setReadProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const headings = useMemo(() => extractHeadings(draft), [draft]);
  const pages = useMemo(() => splitLessonPages(draft), [draft]);

  if (!space || !item || !lesson) {
    return (
      <EmptyState
        title="Không tìm thấy bài học"
        action={
          <Button variant="primary" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" /> Về trang chủ
          </Button>
        }
      />
    );
  }

  const handleSave = () => {
    updateItem(item.id, {
      lesson: {
        ...lesson,
        markdown: draft,
        layout: paged ? 'paged' : 'flow',
      },
    });
    notify('Đã lưu bài học.', 'success');
    setEditing(false);
  };

  const toggleReadAloud = () => {
    if (!('speechSynthesis' in window)) {
      notify('Trình duyệt này không hỗ trợ đọc to.', 'warning');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const plain = draft.replace(/```[\s\S]*?```/g, ' ').replace(/[#*>`_[\]()]/g, ' ').replace(/\s+/g, ' ').trim();
    const utter = new SpeechSynthesisUtterance(plain.slice(0, 6000));
    utter.lang = 'vi-VN';
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const scrollToHeading = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTocOpen(false);
    }
  };

  const matchCount =
    searchQuery.trim().length >= 2
      ? draft.toLowerCase().split(searchQuery.trim().toLowerCase()).length - 1
      : 0;

  return (
    <div className="space-y-4">
      {/* Reading progress bar */}
      <div className="fixed top-14 md:top-0 left-0 right-0 h-0.5 bg-transparent z-30 sv-no-print pointer-events-none">
        <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${readProgress}%` }} />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border sv-no-print">
        <div className="min-w-0">
          <Link to={`/s/${space.slug}`} className="inline-flex items-center gap-1 text-xs text-muted hover:text-text">
            <ArrowLeft className="w-3.5 h-3.5" /> {space.title}
          </Link>
          <h1 className="text-lg sm:text-xl font-semibold text-text truncate">{item.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setTocOpen(true)}>
            <List className="w-4 h-4" /> Mục lục
          </Button>
          <div className="hidden sm:flex items-center border border-border rounded-md overflow-hidden bg-surface">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(14, s - 1))}
              className="px-2 py-1 text-xs hover:bg-surface-2 cursor-pointer"
              aria-label="Giảm cỡ chữ"
            >
              A-
            </button>
            <span className="px-2 text-xs text-muted">{fontSize}px</span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(22, s + 1))}
              className="px-2 py-1 text-xs hover:bg-surface-2 cursor-pointer"
              aria-label="Tăng cỡ chữ"
            >
              A+
            </button>
          </div>
          <Button variant={paged ? 'primary' : 'secondary'} size="sm" onClick={() => setPaged((p) => !p)}>
            <FileText className="w-4 h-4" /> {paged ? 'Trang A4' : 'Liền mạch'}
          </Button>
          {paged && (
            <Button variant="secondary" size="sm" onClick={() => window.print()}>
              <Printer className="w-4 h-4" /> In
            </Button>
          )}
          <Button variant={speaking ? 'primary' : 'secondary'} size="sm" onClick={toggleReadAloud}>
            {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{speaking ? 'Dừng' : 'Đọc to'}</span>
          </Button>
          <Button variant={editing ? 'primary' : 'secondary'} size="sm" onClick={() => setEditing((e) => !e)}>
            {editing ? <Eye className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            <span className="hidden sm:inline">{editing ? 'Xem' : 'Soạn'}</span>
          </Button>
        </div>
      </div>

      {editing ? (
        <div className="space-y-3">
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => { setDraft(lesson.markdown); setEditing(false); }}>
              Huỷ
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              <Save className="w-4 h-4" /> Lưu bài học
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full min-h-[65vh] p-4 font-mono text-sm bg-surface border border-border rounded-lg text-text resize-y"
              placeholder="Soạn Markdown SVLF tại đây…"
            />
            <div className="p-5 bg-surface border border-border rounded-lg max-h-[65vh] overflow-y-auto" style={{ fontSize }}>
              <Markdown content={draft} allowEmbeddedQuiz enableHeadingsId />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[15rem_1fr] gap-6 items-start">
          {/* Desktop TOC */}
          <aside className="hidden lg:block sticky top-6 space-y-4 sv-no-print">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm trong bài…"
                className="w-full pl-8 pr-2 py-1.5 text-xs bg-surface border border-border rounded-md text-text"
              />
              {searchQuery.trim().length >= 2 && (
                <div className="text-[11px] text-muted mt-1">{matchCount} lần xuất hiện</div>
              )}
            </div>
            <div className="p-3 bg-surface border border-border rounded-lg">
              <div className="text-xs font-semibold text-muted mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Mục lục
              </div>
              {headings.length === 0 ? (
                <div className="text-xs text-muted">Chưa có heading ## / ###.</div>
              ) : (
                <ul className="space-y-1 text-xs">
                  {headings.map((h) => (
                    <li key={h.slug} className={h.level === 3 ? 'pl-3' : ''}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.slug)}
                        className="text-left text-muted hover:text-accent transition-colors cursor-pointer line-clamp-2 py-0.5"
                      >
                        {h.text}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0" style={{ fontSize: `${fontSize}px` }}>
            {paged ? (
              <div>
                {pages.map((pageMd, i) => (
                  <div key={i} className="sv-a4-sheet">
                    <Markdown content={pageMd} allowEmbeddedQuiz enableHeadingsId />
                    <div className="mt-8 pt-2 border-t border-border text-[11px] text-muted text-right sv-no-print">
                      Trang {i + 1} / {pages.length}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="max-w-3xl bg-surface border border-border rounded-lg p-5 sm:p-8">
                <Markdown content={draft} allowEmbeddedQuiz enableHeadingsId />
              </div>
            )}
          </article>
        </div>
      )}

      {/* Mobile TOC Modal */}
      <Modal open={tocOpen} onClose={() => setTocOpen(false)} title="Mục lục bài học">
        {headings.length === 0 ? (
          <p className="text-sm text-muted">Chưa có mục lục.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {headings.map((h) => (
              <li key={h.slug} className={h.level === 3 ? 'pl-4 text-muted' : 'font-medium'}>
                <button type="button" onClick={() => scrollToHeading(h.slug)} className="text-left hover:text-accent py-1 cursor-pointer">
                  {h.text}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </div>
  );
};
