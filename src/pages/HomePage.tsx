import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  BookOpen,
  Clock,
  Download,
  EyeOff,
  FileCode2,
  FileText,
  Globe,
  Link2,
  ListChecks,
  Lock,
  Plus,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { isImageIcon, SpaceIcon } from '../components/SpaceIcon';
import { Badge, EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Modal } from '../components/ui/Modal';
import { useNotify } from '../components/ui/Toast';
import { useI18n } from '../i18n';
import { PALETTE } from '../lib/colors';
import { useVaultStore } from '../store/useVaultStore';
import type { ItemType, Space, WorkspaceBackup } from '../types/studyvault';

const TYPE_ICONS: Record<ItemType, React.ReactNode> = {
  quiz: <ListChecks className="w-4 h-4" />,
  lesson: <BookOpen className="w-4 h-4" />,
  pdf: <FileText className="w-4 h-4" />,
  html: <FileCode2 className="w-4 h-4" />,
  link: <Link2 className="w-4 h-4" />,
};

export const HomePage: React.FC = () => {
  const { t } = useI18n();
  const { vault, progress, exportBackup, importBackup, resetToSeed } = useVaultStore();
  const { notify } = useNotify();
  const navigate = useNavigate();

  const [backupOpen, setBackupOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const fileRef = useRef<HTMLInputElement>(null);

  const visibleSpaces = useMemo(
    () => vault.spaces.filter((s) => s.listed && s.status === 'published'),
    [vault.spaces]
  );

  const itemCountBySpace = useMemo(() => {
    const map: Record<string, number> = {};
    for (const it of vault.items) {
      map[it.spaceId] = (map[it.spaceId] ?? 0) + 1;
    }
    return map;
  }, [vault.items]);

  const totalQuestions = useMemo(
    () =>
      vault.items.reduce(
        (sum, it) => sum + (it.quiz?.sections.reduce((s, sec) => s + sec.questions.length, 0) ?? 0),
        0
      ),
    [vault.items]
  );

  const recentItems = progress.recent.slice(0, 3);

  const handleExport = () => {
    const data = exportBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studyvault-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất file sao lưu JSON.', 'success');
  };

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as WorkspaceBackup;
      if (parsed.format !== 'studyvault.backup' || !parsed.vault || !parsed.progress) {
        notify('File không đúng định dạng sao lưu StudyVault.', 'error');
        return;
      }
      importBackup(parsed, importMode);
      notify(importMode === 'replace' ? 'Đã khôi phục toàn bộ dữ liệu.' : 'Đã gộp dữ liệu sao lưu.', 'success');
      setBackupOpen(false);
    } catch {
      notify('Không đọc được file JSON.', 'error');
    }
  };

  const renderVisibilityBadge = (space: Space) => {
    if (space.visibility === 'public') {
      return (
        <Badge tone="success">
          <Globe className="w-3 h-3" /> {t('vis.public')}
        </Badge>
      );
    }
    if (space.visibility === 'password') {
      return (
        <Badge tone="warning">
          <Lock className="w-3 h-3" /> {t('vis.password')}
        </Badge>
      );
    }
    return (
      <Badge tone="neutral">
        <EyeOff className="w-3 h-3" /> {t('vis.private')}
      </Badge>
    );
  };

  return (
    <div className="space-y-8">
      {/* Hero / Compact Summary */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">{t('app.name')}</h1>
          <p className="text-sm text-muted mt-1">{t('app.tagline')}</p>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted">
            <span>
              <strong className="text-text font-semibold">{vault.spaces.length}</strong> không gian
            </span>
            <span>
              <strong className="text-text font-semibold">{vault.items.length}</strong> mục tài liệu
            </span>
            <span>
              <strong className="text-text font-semibold">{totalQuestions}</strong> câu hỏi quiz
            </span>
            <span>
              <strong className="text-text font-semibold">{progress.attempts.length}</strong> lượt làm bài
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setBackupOpen(true)}>
            <Download className="w-4 h-4" />
            {t('home.backup')}
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/manage')}>
            <Plus className="w-4 h-4" />
            {t('home.newSpace')}
          </Button>
        </div>
      </section>

      {/* Continue learning */}
      {recentItems.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-muted mb-3 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {t('home.recent')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sv-stagger">
            {recentItems.map((r) => (
              <Link
                key={`${r.spaceSlug}/${r.itemSlug}`}
                to={`/s/${r.spaceSlug}/${r.itemSlug}`}
                className="flex items-center gap-3 p-3 bg-surface border border-border rounded-lg hover:border-accent/50 sv-card-lift"
              >
                <span className="w-9 h-9 rounded-md bg-accent-soft text-accent-text flex items-center justify-center shrink-0">
                  {TYPE_ICONS[r.type]}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-text truncate">{r.title}</div>
                  <div className="text-xs text-muted truncate">{r.spaceTitle}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Spaces Grid */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-text">{t('home.spaces')}</h2>
          <Link to="/manage" className="text-xs font-medium text-accent hover:underline">
            Quản lý tất cả →
          </Link>
        </div>

        {visibleSpaces.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="w-10 h-10" />}
            title={t('home.empty')}
            description="Bấm Tạo không gian hoặc Nhập bằng AI để bắt đầu thêm môn học của bạn."
            action={
              <Button variant="primary" onClick={() => navigate('/manage')}>
                <Plus className="w-4 h-4" /> {t('home.newSpace')}
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sv-stagger">
            {visibleSpaces.map((space) => {
              const p = PALETTE[space.color] ?? PALETTE.indigo;
              const count = itemCountBySpace[space.id] ?? 0;
              return (
                <Link
                  key={space.id}
                  to={`/s/${space.slug}`}
                  className="group flex flex-col bg-surface border border-border rounded-lg overflow-hidden hover:border-accent/60 sv-card-lift"
                >
                  {isImageIcon(space.icon) ? (
                    <div className="relative h-44 border-b border-border overflow-hidden bg-surface-2">
                      <img
                        src={space.icon}
                        alt={space.title}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <div className="absolute top-3 right-3">{renderVisibilityBadge(space)}</div>
                    </div>
                  ) : (
                    <div className={`h-28 ${p.softBg} flex items-center justify-between px-5 border-b border-border`}>
                      <span className="transition-transform duration-200 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                        <SpaceIcon icon={space.icon} alt={space.title} className="text-4xl select-none" />
                      </span>
                      {renderVisibilityBadge(space)}
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-base text-text group-hover:text-accent transition-colors line-clamp-1">
                      {space.title}
                    </h3>
                    <p className="text-sm text-muted mt-1 line-clamp-2 flex-1">
                      {space.description.replace(/[#*_`>]/g, '').trim()}
                    </p>
                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted">
                      <span>{count} mục</span>
                      <span className="font-medium text-accent-text inline-block transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0">Mở →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Backup / Restore Modal */}
      <Modal open={backupOpen} onClose={() => setBackupOpen(false)} title="Sao lưu & Khôi phục dữ liệu">
        <div className="space-y-4">
          <div className="p-3.5 bg-bg border border-border rounded-md">
            <h3 className="text-sm font-semibold text-text">Xuất file sao lưu (.json)</h3>
            <p className="text-xs text-muted mt-1">
              Bao gồm toàn bộ không gian, mục, câu hỏi quiz, bài học và tiến độ học. (File PDF/HTML lớn nằm trong IndexedDB.)
            </p>
            <Button variant="primary" size="sm" className="mt-3" onClick={handleExport}>
              <Download className="w-4 h-4" /> Tải file JSON
            </Button>
          </div>

          <div className="p-3.5 bg-bg border border-border rounded-md">
            <h3 className="text-sm font-semibold text-text">Nhập từ file sao lưu</h3>
            <div className="flex gap-4 mt-2 text-xs">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="importMode"
                  checked={importMode === 'merge'}
                  onChange={() => setImportMode('merge')}
                />
                Gộp thêm (giữ dữ liệu cũ)
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="importMode"
                  checked={importMode === 'replace'}
                  onChange={() => setImportMode('replace')}
                />
                Thay thế toàn bộ
              </label>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleImportFile(f);
                e.target.value = '';
              }}
            />
            <Button variant="secondary" size="sm" className="mt-3" onClick={() => fileRef.current?.click()}>
              <Upload className="w-4 h-4" /> Chọn file JSON
            </Button>
          </div>

          <div className="pt-2 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted">Cần quay lại dữ liệu mẫu ban đầu?</span>
            <Button variant="ghost" size="sm" onClick={() => setResetOpen(true)}>
              <RotateCcw className="w-3.5 h-3.5" /> Khôi phục mẫu
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Khôi phục dữ liệu mẫu?"
        description="Hành động này sẽ xoá toàn bộ không gian, câu hỏi và tiến độ hiện tại trong trình duyệt và khôi phục lại không gian mẫu."
        confirmLabel="Khôi phục"
        danger
        onConfirm={() => {
          resetToSeed();
          setBackupOpen(false);
          notify('Đã khôi phục dữ liệu mẫu.', 'info');
        }}
      />
    </div>
  );
};
