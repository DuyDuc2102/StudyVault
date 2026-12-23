import React, { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Search } from 'lucide-react';
import { SpaceIcon } from '../components/SpaceIcon';
import { Badge, EmptyState } from '../components/ui/Badge';
import { normalizeText } from '../lib/text';
import { useVaultStore } from '../store/useVaultStore';

export const SearchPage: React.FC = () => {
  const { vault } = useVaultStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return { spaces: [], items: [], questions: [] };

    const spaces = vault.spaces.filter((s) => normalizeText(`${s.title} ${s.description}`).includes(q));
    const items = vault.items
      .filter((it) =>
        normalizeText(`${it.title} ${it.summary} ${it.lesson?.markdown ?? ''}`).includes(q)
      )
      .slice(0, 30);

    const questions: Array<{ spaceSlug: string; itemSlug: string; itemTitle: string; stem: string; n: number }> = [];
    for (const it of vault.items) {
      if (it.type !== 'quiz' || !it.quiz) continue;
      const sp = vault.spaces.find((s) => s.id === it.spaceId);
      if (!sp) continue;
      for (const sec of it.quiz.sections) {
        for (const qs of sec.questions) {
          if (normalizeText(`${qs.stem} ${qs.explanation ?? ''}`).includes(q)) {
            questions.push({ spaceSlug: sp.slug, itemSlug: it.slug, itemTitle: it.title, stem: qs.stem, n: qs.n });
            if (questions.length >= 40) break;
          }
        }
        if (questions.length >= 40) break;
      }
    }

    return { spaces, items, questions };
  }, [query, vault]);

  const total = results.spaces.length + results.items.length + results.questions.length;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <h1 className="text-xl font-semibold text-text">Tìm kiếm toàn site</h1>
      <div className="relative">
        <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Gõ từ khoá không dấu hoặc có dấu…"
          autoFocus
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-surface border border-border rounded-lg text-text"
        />
      </div>

      {!query.trim() ? (
        <p className="text-sm text-muted">Nhập từ khoá để tìm nhanh không gian, bài học, quiz hoặc câu hỏi.</p>
      ) : total === 0 ? (
        <EmptyState title="Không tìm thấy kết quả" description={`Không có nội dung khớp với "${query}".`} />
      ) : (
        <div className="space-y-5">
          {results.spaces.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-semibold text-muted uppercase">Không gian ({results.spaces.length})</h2>
              <div className="bg-surface border border-border rounded-lg divide-y divide-border">
                {results.spaces.map((s) => (
                  <Link key={s.id} to={`/s/${s.slug}`} className="block px-4 py-3 hover:bg-surface-2/60">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-text">
                      <SpaceIcon
                        icon={s.icon}
                        alt={s.title}
                        className="text-base"
                        imgClassName="w-6 h-6 rounded object-cover shrink-0"
                      />
                      <span>{s.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.items.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-semibold text-muted uppercase">Tài liệu ({results.items.length})</h2>
              <div className="bg-surface border border-border rounded-lg divide-y divide-border">
                {results.items.map((it) => {
                  const sp = vault.spaces.find((s) => s.id === it.spaceId);
                  if (!sp) return null;
                  return (
                    <Link
                      key={it.id}
                      to={`/s/${sp.slug}/${it.slug}`}
                      className="flex items-center justify-between gap-2 px-4 py-3 hover:bg-surface-2/60"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-text truncate">{it.title}</div>
                        <div className="text-xs text-muted">{sp.title}</div>
                      </div>
                      <Badge tone="neutral">{it.type}</Badge>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {results.questions.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-semibold text-muted uppercase">Câu hỏi quiz ({results.questions.length})</h2>
              <div className="bg-surface border border-border rounded-lg divide-y divide-border">
                {results.questions.map((rq, idx) => (
                  <Link
                    key={idx}
                    to={`/s/${rq.spaceSlug}/${rq.itemSlug}?view=answers`}
                    className="block px-4 py-3 hover:bg-surface-2/60"
                  >
                    <div className="text-xs text-muted">
                      {rq.itemTitle} · Câu {rq.n}
                    </div>
                    <div className="text-sm text-text line-clamp-2 mt-0.5">{rq.stem}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
