import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { normalizeText } from '../../lib/text';
import { Modal } from './Modal';

export interface CommandItem {
  id: string;
  label: string;
  subtitle?: string;
  meta?: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  title: string;
  placeholder?: string;
  items: CommandItem[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  title,
  placeholder = 'Tìm kiếm…',
  items,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return items.slice(0, 60);
    return items
      .filter((it) => normalizeText(`${it.label} ${it.subtitle ?? ''} ${it.meta ?? ''}`).includes(q))
      .slice(0, 60);
  }, [items, query]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title={title} size="lg">
      <div className="relative mb-3">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoFocus
          className="w-full pl-9 pr-3 py-2 text-sm bg-bg border border-border rounded-md text-text"
        />
      </div>
      <div className="max-h-80 overflow-y-auto divide-y divide-border border border-border rounded-md">
        {filtered.length === 0 ? (
          <div className="p-6 text-center text-sm text-muted">Không tìm thấy kết quả phù hợp.</div>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                item.onSelect();
                handleClose();
              }}
              className="w-full text-left px-3 py-2.5 hover:bg-surface-2 transition-colors flex items-start justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-text truncate">{item.label}</div>
                {item.subtitle && <div className="text-xs text-muted truncate mt-0.5">{item.subtitle}</div>}
              </div>
              {item.meta && <span className="text-xs text-muted shrink-0 font-mono">{item.meta}</span>}
            </button>
          ))
        )}
      </div>
    </Modal>
  );
};
