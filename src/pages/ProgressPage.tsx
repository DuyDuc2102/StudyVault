import React, { useMemo } from 'react';
import { Link } from 'react-router';
import { Trash2, TrendingUp } from 'lucide-react';
import { Badge, EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';
import { formatDuration } from '../lib/text';
import { useVaultStore } from '../store/useVaultStore';

export const ProgressPage: React.FC = () => {
  const { vault, progress, clearWrongBank } = useVaultStore();
  const { notify } = useNotify();

  const totalWrong = useMemo(
    () => Object.values(progress.wrongBank).reduce((s, arr) => s + arr.length, 0),
    [progress.wrongBank]
  );

  const avgScore = useMemo(() => {
    if (progress.attempts.length === 0) return 0;
    const sum = progress.attempts.reduce((s, a) => s + a.scorePercent, 0);
    return Math.round(sum / progress.attempts.length);
  }, [progress.attempts]);

  const itemLookup = useMemo(() => {
    const map = new Map<string, { title: string; spaceSlug: string; itemSlug: string }>();
    for (const it of vault.items) {
      const sp = vault.spaces.find((s) => s.id === it.spaceId);
      if (sp) map.set(it.id, { title: it.title, spaceSlug: sp.slug, itemSlug: it.slug });
    }
    return map;
  }, [vault]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-text flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" /> Tiến độ học tập
          </h1>
          <p className="text-sm text-muted">Lưu trực tiếp trên trình duyệt này (localStorage).</p>
        </div>
        {totalWrong > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              clearWrongBank();
              notify('Đã xoá danh sách câu sai.', 'info');
            }}
          >
            <Trash2 className="w-4 h-4" /> Xoá kho câu sai
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sv-stagger">
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-2xl font-semibold text-text">{progress.attempts.length}</div>
          <div className="text-xs text-muted mt-0.5">Lượt làm quiz</div>
        </div>
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-2xl font-semibold text-accent">{avgScore}%</div>
          <div className="text-xs text-muted mt-0.5">Điểm trung bình</div>
        </div>
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-2xl font-semibold text-danger">{totalWrong}</div>
          <div className="text-xs text-muted mt-0.5">Câu sai cần ôn lại</div>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-text">Lịch sử làm bài gần đây</h2>
        {progress.attempts.length === 0 ? (
          <EmptyState
            title="Chưa có lượt làm bài nào"
            description="Hãy mở một quiz và hoàn thành lượt đầu tiên để theo dõi tiến độ."
          />
        ) : (
          <div className="bg-surface border border-border rounded-lg divide-y divide-border overflow-hidden">
            {progress.attempts.map((a) => {
              const info = itemLookup.get(a.itemId);
              return (
                <div key={a.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                  <div className="min-w-0">
                    {info ? (
                      <Link to={`/s/${info.spaceSlug}/${info.itemSlug}`} className="font-medium text-text hover:text-accent">
                        {info.title}
                      </Link>
                    ) : (
                      <span className="font-medium text-muted">Quiz đã xoá</span>
                    )}
                    <div className="text-xs text-muted mt-0.5">
                      {new Date(a.finishedAt).toLocaleString('vi-VN')} ·{' '}
                      {a.mode === 'exam' ? 'Thi thử' : a.mode === 'review' ? 'Làm xong mới chấm' : 'Luyện tập'} ·{' '}
                      {formatDuration(a.durationSec)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted">
                      {a.correctCount}/{a.totalQuestions}
                    </span>
                    <Badge tone={a.scorePercent >= 80 ? 'success' : a.scorePercent >= 50 ? 'warning' : 'danger'}>
                      {a.scorePercent}%
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
