import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft,
  BookOpen,
  FileCode2,
  FileText,
  Globe,
  Link2,
  ListChecks,
  Lock,
  Plus,
  Settings,
  Sparkles,
} from 'lucide-react';
import { Markdown } from '../components/Markdown';
import { SpaceIcon } from '../components/SpaceIcon';
import { Badge, EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';
import { PALETTE } from '../lib/colors';
import { sha256Hex } from '../lib/hash';
import { useVaultStore } from '../store/useVaultStore';
import type { Item, ItemType } from '../types/studyvault';

const TYPE_META: Record<ItemType, { label: string; icon: React.ReactNode }> = {
  quiz: { label: 'Quiz', icon: <ListChecks className="w-4 h-4" /> },
  lesson: { label: 'Bài học', icon: <BookOpen className="w-4 h-4" /> },
  pdf: { label: 'PDF', icon: <FileText className="w-4 h-4" /> },
  html: { label: 'HTML', icon: <FileCode2 className="w-4 h-4" /> },
  link: { label: 'Liên kết', icon: <Link2 className="w-4 h-4" /> },
};

export const SpacePage: React.FC = () => {
  const { spaceSlug } = useParams();
  const navigate = useNavigate();
  const { vault, progress, isSpaceUnlocked, unlockSpace } = useVaultStore();
  const { notify } = useNotify();

  const space = vault.spaces.find((s) => s.slug === spaceSlug);
  const [passInput, setPassInput] = useState('');
  const [shake, setShake] = useState(false);

  const items = useMemo(() => {
    if (!space) return [];
    return vault.items.filter((i) => i.spaceId === space.id).sort((a, b) => a.order - b.order);
  }, [vault.items, space]);

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>();
    for (const it of items) {
      const label = it.groupLabel?.trim() || 'Nội dung';
      const arr = map.get(label) ?? [];
      arr.push(it);
      map.set(label, arr);
    }
    return [...map.entries()];
  }, [items]);

  if (!space) {
    return (
      <EmptyState
        title="Không tìm thấy không gian"
        description="Không gian học tập này không tồn tại hoặc đã bị xoá."
        action={
          <Button variant="primary" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" /> Về trang chủ
          </Button>
        }
      />
    );
  }

  const palette = PALETTE[space.color] ?? PALETTE.indigo;
  const unlocked = isSpaceUnlocked(space);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha256Hex(passInput);
    if (!space.passwordHash || hash === space.passwordHash) {
      unlockSpace(space.id);
      setPassInput('');
      notify('Đã mở khoá không gian!', 'success');
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      notify('Mật khẩu không đúng.', 'error');
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto py-12">
        <div className={`p-6 bg-surface border border-border rounded-lg text-center ${shake ? 'sv-shake' : ''}`}>
          <div className={`w-14 h-14 mx-auto rounded-lg ${palette.softBg} flex items-center justify-center text-3xl mb-3 overflow-hidden`}>
            <SpaceIcon icon={space.icon} alt={space.title} fallback="🔒" imgClassName="w-full h-full object-cover" />
          </div>
          <h1 className="text-xl font-semibold text-text">{space.title}</h1>
          <p className="text-sm text-muted mt-1">Không gian này được bảo vệ bằng mật khẩu nội bộ.</p>
          <form onSubmit={handleUnlock} className="mt-5 space-y-3">
            <input
              type="password"
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Nhập mật khẩu để mở khoá…"
              className="w-full px-3 py-2 text-sm bg-bg border border-border rounded-md text-text"
              autoFocus
            />
            <Button type="submit" variant="primary" className="w-full">
              <Lock className="w-4 h-4" /> Mở khoá
            </Button>
          </form>
          <Link to="/" className="inline-block mt-4 text-xs text-muted hover:text-text">
            ← Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const getItemMetric = (it: Item) => {
    if (it.type === 'quiz' && it.quiz) {
      const total = it.quiz.sections.reduce((s, sec) => s + sec.questions.length, 0);
      const wrong = progress.wrongBank[it.id]?.length ?? 0;
      return `${total} câu${wrong > 0 ? ` · ${wrong} câu sai` : ''}`;
    }
    if (it.type === 'lesson' && it.lesson) {
      const words = it.lesson.markdown.trim().split(/\s+/).length;
      return `~${Math.max(1, Math.round(words / 220))} phút đọc`;
    }
    if ((it.type === 'pdf' || it.type === 'html') && it.file) {
      return `${(it.file.fileSize / 1024).toFixed(0)} KB`;
    }
    if (it.type === 'link') return 'Liên kết ngoài';
    return '';
  };

  return (
    <div className="space-y-6">
      <div>
        <Link to="/" className="inline-flex items-center gap-1 text-xs text-muted hover:text-text mb-3">
          <ArrowLeft className="w-3.5 h-3.5" /> Trang chủ
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`w-12 h-12 rounded-lg ${palette.softBg} flex items-center justify-center text-2xl shrink-0 overflow-hidden`}>
              <SpaceIcon icon={space.icon} alt={space.title} fallback="📚" imgClassName="w-full h-full object-cover" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-semibold text-text">{space.title}</h1>
                <Badge tone={space.visibility === 'public' ? 'success' : space.visibility === 'password' ? 'warning' : 'neutral'}>
                  {space.visibility === 'public' ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  {space.visibility === 'public' ? 'Công khai' : space.visibility === 'password' ? 'Mật khẩu' : 'Riêng tư'}
                </Badge>
              </div>
              <p className="text-xs text-muted mt-0.5">{items.length} mục tài liệu</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate(`/import?space=${space.id}`)}>
              <Sparkles className="w-4 h-4" /> Nhập bằng AI
            </Button>
            <Button variant="secondary" size="sm" onClick={() => navigate(`/manage?space=${space.id}`)}>
              <Settings className="w-4 h-4" /> Quản lý mục
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-6 items-start">
        {space.description && (
          <aside className="p-4 bg-surface border border-border rounded-lg text-sm">
            <Markdown content={space.description} compact />
          </aside>
        )}

        <div className={`space-y-4 ${space.description ? '' : 'lg:col-span-2'}`}>
          {items.length === 0 ? (
            <EmptyState
              icon={<Plus className="w-8 h-8" />}
              title="Không gian này chưa có tài liệu"
              description="Thêm quiz, bài học, PDF, trang HTML hoặc dùng Nhập bằng AI."
              action={
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={() => navigate(`/manage?space=${space.id}`)}>
                    <Plus className="w-4 h-4" /> Thêm mục
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => navigate(`/import?space=${space.id}`)}>
                    <Sparkles className="w-4 h-4" /> Nhập AI
                  </Button>
                </div>
              }
            />
          ) : (
            groups.map(([groupName, groupItems]) => (
              <section key={groupName} className="bg-surface border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-surface-2 border-b border-border flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-text">{groupName}</h2>
                  <span className="text-xs text-muted">{groupItems.length}</span>
                </div>
                <div className="divide-y divide-border">
                  {groupItems.map((it) => {
                    const meta = TYPE_META[it.type];
                    const metric = getItemMetric(it);
                    const hasSession = Boolean(progress.sessions[it.id]);
                    return (
                      <Link
                        key={it.id}
                        to={`/s/${space.slug}/${it.slug}`}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5 hover:bg-surface-2/60 transition-colors"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-md bg-accent-soft text-accent-text flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none">
                            {meta.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium text-sm text-text">{it.title}</span>
                              {it.status === 'draft' && <Badge tone="warning">Nháp</Badge>}
                              {hasSession && <Badge tone="info">Đang làm dở</Badge>}
                            </div>
                            {it.summary && <p className="text-xs text-muted mt-0.5 line-clamp-1">{it.summary}</p>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:shrink-0 pl-12 sm:pl-0">
                          {metric && <span className="text-xs text-muted">{metric}</span>}
                          <Badge tone="neutral">{meta.label}</Badge>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
