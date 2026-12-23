import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import {
  BookOpen,
  Edit3,
  ExternalLink,
  FileCode2,
  FileText,
  Link2,
  ListChecks,
  Plus,
  Trash2,
} from 'lucide-react';
import { SpaceIcon } from '../components/SpaceIcon';
import { Badge, EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Modal } from '../components/ui/Modal';
import { useNotify } from '../components/ui/Toast';
import { PALETTE, PALETTE_LIST, SPACE_ICONS } from '../lib/colors';
import { sha256Hex } from '../lib/hash';
import { useVaultStore } from '../store/useVaultStore';
import type { Item, ItemType, Space, SpaceColor, SpaceVisibility } from '../types/studyvault';

const TYPE_ICONS: Record<ItemType, React.ReactNode> = {
  quiz: <ListChecks className="w-4 h-4" />,
  lesson: <BookOpen className="w-4 h-4" />,
  pdf: <FileText className="w-4 h-4" />,
  html: <FileCode2 className="w-4 h-4" />,
  link: <Link2 className="w-4 h-4" />,
};

export const ManagePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { vault, createSpace, updateSpace, deleteSpace, createItem, updateItem, deleteItem } = useVaultStore();
  const { notify } = useNotify();

  const activeSpaceId = searchParams.get('space') ?? vault.spaces[0]?.id ?? '';
  const activeSpace = vault.spaces.find((s) => s.id === activeSpaceId);

  const [spaceModalOpen, setSpaceModalOpen] = useState(false);
  const [editingSpace, setEditingSpace] = useState<Space | null>(null);
  const [sTitle, setSTitle] = useState('');
  const [sDesc, setSDesc] = useState('');
  const [sColor, setSColor] = useState<SpaceColor>('indigo');
  const [sIcon, setSIcon] = useState('📚');
  const [sVis, setSVis] = useState<SpaceVisibility>('public');
  const [sPassword, setSPassword] = useState('');

  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [iType, setIType] = useState<ItemType>('quiz');
  const [iTitle, setITitle] = useState('');
  const [iSummary, setISummary] = useState('');
  const [iGroup, setIGroup] = useState('');
  const [iUrl, setIUrl] = useState('');

  const [confirmDeleteSpace, setConfirmDeleteSpace] = useState<Space | null>(null);
  const [confirmDeleteItem, setConfirmDeleteItem] = useState<Item | null>(null);

  const spaceItems = useMemo(
    () => (activeSpace ? vault.items.filter((i) => i.spaceId === activeSpace.id).sort((a, b) => a.order - b.order) : []),
    [vault.items, activeSpace]
  );

  const openNewSpace = () => {
    setEditingSpace(null);
    setSTitle('');
    setSDesc('');
    setSColor('indigo');
    setSIcon('📚');
    setSVis('public');
    setSPassword('');
    setSpaceModalOpen(true);
  };

  const openEditSpace = (sp: Space) => {
    setEditingSpace(sp);
    setSTitle(sp.title);
    setSDesc(sp.description);
    setSColor(sp.color);
    setSIcon(sp.icon);
    setSVis(sp.visibility);
    setSPassword('');
    setSpaceModalOpen(true);
  };

  const saveSpace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle.trim()) return;
    let passwordHash = editingSpace?.passwordHash;
    if (sVis === 'password' && sPassword.trim()) {
      passwordHash = await sha256Hex(sPassword.trim());
    } else if (sVis !== 'password') {
      passwordHash = undefined;
    }

    if (editingSpace) {
      updateSpace(editingSpace.id, {
        title: sTitle.trim(),
        description: sDesc,
        color: sColor,
        icon: sIcon,
        visibility: sVis,
        passwordHash,
      });
      notify('Đã cập nhật không gian.', 'success');
    } else {
      const created = createSpace({
        title: sTitle.trim(),
        description: sDesc,
        color: sColor,
        icon: sIcon,
        visibility: sVis,
        passwordHash,
        listed: true,
        status: 'published',
      });
      setSearchParams({ space: created.id });
      notify('Đã tạo không gian mới.', 'success');
    }
    setSpaceModalOpen(false);
  };

  const openNewItem = () => {
    setEditingItem(null);
    setIType('quiz');
    setITitle('');
    setISummary('');
    setIGroup('');
    setIUrl('');
    setItemModalOpen(true);
  };

  const openEditItem = (it: Item) => {
    setEditingItem(it);
    setIType(it.type);
    setITitle(it.title);
    setISummary(it.summary);
    setIGroup(it.groupLabel);
    setIUrl(it.url ?? '');
    setItemModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSpace || !iTitle.trim()) return;
    if (editingItem) {
      updateItem(editingItem.id, {
        title: iTitle.trim(),
        summary: iSummary,
        groupLabel: iGroup.trim(),
        url: iType === 'link' ? iUrl.trim() : undefined,
      });
      notify('Đã cập nhật mục.', 'success');
    } else {
      createItem({
        spaceId: activeSpace.id,
        type: iType,
        title: iTitle.trim(),
        summary: iSummary,
        groupLabel: iGroup.trim() || (iType === 'quiz' ? 'Luyện tập' : 'Tài liệu'),
        status: 'published',
        url: iType === 'link' ? iUrl.trim() : undefined,
        quiz:
          iType === 'quiz'
            ? {
                sections: [{ id: `sec_${Date.now()}`, key: 'p1', title: 'Phần 1', questions: [] }],
                settings: { modes: 'both', defaultTimeMinutes: 15, showExplanationInExam: true, openBank: true },
              }
            : undefined,
        lesson: iType === 'lesson' ? { markdown: '## Mở đầu\n\nViết nội dung bài học tại đây…\n', layout: 'flow' } : undefined,
      });
      notify('Đã thêm mục mới.', 'success');
    }
    setItemModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-text">Quản lý nội dung</h1>
          <p className="text-sm text-muted">Tạo, chỉnh sửa không gian học tập và các mục quiz, bài học, PDF, HTML, link.</p>
        </div>
        <Button variant="primary" onClick={openNewSpace}>
          <Plus className="w-4 h-4" /> Tạo không gian
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-5 items-start">
        {/* Spaces list */}
        <aside className="bg-surface border border-border rounded-lg overflow-hidden">
          <div className="px-3.5 py-2.5 bg-surface-2 border-b border-border text-xs font-semibold text-muted">
            Không gian ({vault.spaces.length})
          </div>
          <div className="divide-y divide-border">
            {vault.spaces.map((sp) => {
              const active = sp.id === activeSpace?.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSearchParams({ space: sp.id })}
                  className={`w-full text-left px-3.5 py-3 flex items-center gap-2.5 cursor-pointer transition-colors ${
                    active ? 'bg-accent-soft text-accent-text' : 'hover:bg-surface-2/60 text-text'
                  }`}
                >
                  <span className="w-7 h-7 flex items-center justify-center shrink-0 text-lg overflow-hidden rounded-md">
                    <SpaceIcon icon={sp.icon} alt={sp.title} imgClassName="w-full h-full object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{sp.title}</div>
                    <div className="text-[11px] text-muted">{sp.visibility}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active space items */}
        <div>
          {!activeSpace ? (
            <EmptyState title="Chưa có không gian nào" action={<Button variant="primary" onClick={openNewSpace}>Tạo ngay</Button>} />
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-surface border border-border rounded-lg flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-10 h-10 rounded-md ${PALETTE[activeSpace.color].softBg} flex items-center justify-center text-xl overflow-hidden shrink-0`}>
                    <SpaceIcon icon={activeSpace.icon} alt={activeSpace.title} imgClassName="w-full h-full object-cover" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-semibold text-base text-text truncate">{activeSpace.title}</h2>
                    <div className="text-xs text-muted font-mono">/s/{activeSpace.slug}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/s/${activeSpace.slug}`}>
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-3.5 h-3.5" /> Mở
                    </Button>
                  </Link>
                  <Button variant="secondary" size="sm" onClick={() => openEditSpace(activeSpace)}>
                    <Edit3 className="w-3.5 h-3.5" /> Sửa
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setConfirmDeleteSpace(activeSpace)}>
                    <Trash2 className="w-3.5 h-3.5 text-danger" />
                  </Button>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-surface-2 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-semibold text-text">Mục trong không gian ({spaceItems.length})</span>
                  <Button variant="primary" size="sm" onClick={openNewItem}>
                    <Plus className="w-3.5 h-3.5" /> Thêm mục
                  </Button>
                </div>
                {spaceItems.length === 0 ? (
                  <div className="p-8 text-center text-sm text-muted">Chưa có mục nào. Bấm "Thêm mục" để bắt đầu.</div>
                ) : (
                  <div className="divide-y divide-border">
                    {spaceItems.map((it) => (
                      <div key={it.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded bg-surface-2 text-muted flex items-center justify-center shrink-0">
                            {TYPE_ICONS[it.type]}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Link to={`/s/${activeSpace.slug}/${it.slug}`} className="text-sm font-medium text-text hover:text-accent truncate">
                                {it.title}
                              </Link>
                              <Badge tone="neutral">{it.type}</Badge>
                            </div>
                            <div className="text-xs text-muted">{it.groupLabel || 'Nội dung'}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 pl-11 sm:pl-0">
                          {it.type === 'quiz' && (
                            <Button variant="secondary" size="sm" onClick={() => navigate(`/manage/quiz/${it.id}`)}>
                              Soạn câu
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => openEditItem(it)}>
                            <Edit3 className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setConfirmDeleteItem(it)}>
                            <Trash2 className="w-3.5 h-3.5 text-danger" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Space Modal */}
      <Modal open={spaceModalOpen} onClose={() => setSpaceModalOpen(false)} title={editingSpace ? 'Sửa không gian' : 'Tạo không gian mới'}>
        <form onSubmit={saveSpace} className="space-y-4 text-sm">
          <label className="block">
            <span className="text-xs text-muted block mb-1">Tên không gian</span>
            <input required value={sTitle} onChange={(e) => setSTitle(e.target.value)} className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
          </label>
          <label className="block">
            <span className="text-xs text-muted block mb-1">Mô tả (hỗ trợ Markdown)</span>
            <textarea rows={3} value={sDesc} onChange={(e) => setSDesc(e.target.value)} className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
          </label>
          <div>
            <span className="text-xs text-muted block mb-1">Biểu tượng</span>
            <div className="flex flex-wrap gap-1.5">
              {SPACE_ICONS.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setSIcon(ic)}
                  className={`w-9 h-9 rounded-md border text-lg cursor-pointer ${sIcon === ic ? 'border-accent bg-accent-soft' : 'border-border bg-bg'}`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs text-muted block mb-1">Màu nhấn</span>
            <div className="flex flex-wrap gap-2">
              {PALETTE_LIST.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSColor(p.id)}
                  className={`w-7 h-7 rounded-full ${p.swatch} cursor-pointer ${sColor === p.id ? 'ring-2 ring-offset-2 ring-accent' : ''}`}
                  aria-label={p.label}
                />
              ))}
            </div>
          </div>
          <label className="block">
            <span className="text-xs text-muted block mb-1">Mức truy cập</span>
            <select value={sVis} onChange={(e) => setSVis(e.target.value as SpaceVisibility)} className="w-full px-3 py-2 bg-bg border border-border rounded-md">
              <option value="public">Công khai</option>
              <option value="password">Mật khẩu (khoá mềm trên trình duyệt)</option>
              <option value="private">Riêng tư (ẩn khỏi trang chủ)</option>
            </select>
          </label>
          {sVis === 'password' && (
            <label className="block">
              <span className="text-xs text-muted block mb-1">Mật khẩu {editingSpace?.passwordHash ? '(để trống nếu giữ nguyên)' : ''}</span>
              <input type="password" value={sPassword} onChange={(e) => setSPassword(e.target.value)} className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
            </label>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setSpaceModalOpen(false)}>Huỷ</Button>
            <Button type="submit" variant="primary">Lưu</Button>
          </div>
        </form>
      </Modal>

      {/* Item Modal */}
      <Modal open={itemModalOpen} onClose={() => setItemModalOpen(false)} title={editingItem ? 'Sửa mục' : 'Thêm mục mới'}>
        <form onSubmit={saveItem} className="space-y-4 text-sm">
          {!editingItem && (
            <label className="block">
              <span className="text-xs text-muted block mb-1">Loại nội dung</span>
              <select value={iType} onChange={(e) => setIType(e.target.value as ItemType)} className="w-full px-3 py-2 bg-bg border border-border rounded-md">
                <option value="quiz">Quiz trắc nghiệm</option>
                <option value="lesson">Bài học Markdown (SVLF)</option>
                <option value="pdf">File PDF</option>
                <option value="html">Trang HTML tự chứa</option>
                <option value="link">Liên kết ngoài</option>
              </select>
            </label>
          )}
          <label className="block">
            <span className="text-xs text-muted block mb-1">Tiêu đề</span>
            <input required value={iTitle} onChange={(e) => setITitle(e.target.value)} className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
          </label>
          <label className="block">
            <span className="text-xs text-muted block mb-1">Tóm tắt ngắn</span>
            <input value={iSummary} onChange={(e) => setISummary(e.target.value)} className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
          </label>
          <label className="block">
            <span className="text-xs text-muted block mb-1">Nhóm hiển thị</span>
            <input value={iGroup} onChange={(e) => setIGroup(e.target.value)} placeholder="VD: Luyện tập, Đề thi, Tài liệu…" className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
          </label>
          {iType === 'link' && (
            <label className="block">
              <span className="text-xs text-muted block mb-1">URL</span>
              <input type="url" required value={iUrl} onChange={(e) => setIUrl(e.target.value)} placeholder="https://…" className="w-full px-3 py-2 bg-bg border border-border rounded-md" />
            </label>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setItemModalOpen(false)}>Huỷ</Button>
            <Button type="submit" variant="primary">Lưu</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(confirmDeleteSpace)}
        onClose={() => setConfirmDeleteSpace(null)}
        title="Xoá không gian?"
        description={`Toàn bộ mục tài liệu bên trong "${confirmDeleteSpace?.title}" sẽ bị xoá vĩnh viễn.`}
        confirmLabel="Xoá"
        danger
        requireText={confirmDeleteSpace?.slug}
        onConfirm={async () => {
          if (confirmDeleteSpace) {
            await deleteSpace(confirmDeleteSpace.id);
            notify('Đã xoá không gian.', 'info');
          }
        }}
      />

      <ConfirmDialog
        open={Boolean(confirmDeleteItem)}
        onClose={() => setConfirmDeleteItem(null)}
        title="Xoá mục tài liệu?"
        description={`Bạn có chắc muốn xoá "${confirmDeleteItem?.title}"?`}
        confirmLabel="Xoá"
        danger
        onConfirm={async () => {
          if (confirmDeleteItem) {
            await deleteItem(confirmDeleteItem.id);
            notify('Đã xoá mục.', 'info');
          }
        }}
      />
    </div>
  );
};
