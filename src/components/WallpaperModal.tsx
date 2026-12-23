import React, { useRef, useState } from 'react';
import { Image, RotateCcw, Upload, X } from 'lucide-react';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { useNotify } from './ui/Toast';
import { useWallpaper, WALLPAPER_PRESETS } from '../theme/WallpaperProvider';

interface WallpaperModalProps {
  open: boolean;
  onClose: () => void;
}

/** Resize & compress uploaded image to fit comfortably inside localStorage (~1.5 MB). */
function compressImageToDataUrl(file: File, maxDim = 1600, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được file ảnh.'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('File ảnh không hợp lệ.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Không tạo được canvas xử lý ảnh.'));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const WallpaperModal: React.FC<WallpaperModalProps> = ({ open, onClose }) => {
  const { config, setConfig, resetWallpaper } = useWallpaper();
  const { notify } = useNotify();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [urlInput, setUrlInput] = useState(
    config.mode === 'custom' && /^https?:\/\//i.test(config.customUrl) ? config.customUrl : ''
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dragging) setDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleUpload(file);
    }
  };

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      notify('Vui lòng chọn file ảnh (JPG, PNG, WebP...).', 'error');
      return;
    }
    try {
      const dataUrl = await compressImageToDataUrl(file);
      try {
        // Test writing before confirming to user
        localStorage.setItem(
          'sv.wallpaper',
          JSON.stringify({ ...config, mode: 'custom', customUrl: dataUrl })
        );
      } catch {
        notify('Ảnh quá lớn so với bộ nhớ trình duyệt. Hãy chọn ảnh nhỏ hơn.', 'error');
        return;
      }
      setConfig({ mode: 'custom', customUrl: dataUrl });
      notify('Đã cập nhật hình nền từ máy!', 'success');
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Không xử lý được ảnh.', 'error');
    }
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      notify('URL ảnh phải bắt đầu bằng http:// hoặc https://', 'warning');
      return;
    }
    setConfig({ mode: 'custom', customUrl: trimmed });
    notify('Đã áp dụng hình nền từ URL!', 'success');
  };

  return (
    <Modal open={open} onClose={onClose} title="Cài đặt hình nền" size="md">
      <div className="space-y-5 text-sm">
        {/* Built-in Presets */}
        <div>
          <div className="text-xs font-semibold text-muted mb-2">Hình nền có sẵn</div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => setConfig({ mode: 'none' })}
              className={`h-16 rounded-md border flex flex-col items-center justify-center gap-1 text-xs cursor-pointer transition-colors ${
                config.mode === 'none'
                  ? 'border-accent bg-accent-soft text-accent-text font-medium'
                  : 'border-border bg-bg text-muted hover:text-text'
              }`}
            >
              <X className="w-4 h-4" />
              <span>Không dùng</span>
            </button>

            {WALLPAPER_PRESETS.map((p) => {
              const active = config.mode === 'preset' && config.presetId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setConfig({ mode: 'preset', presetId: p.id })}
                  className={`relative h-16 rounded-md border overflow-hidden cursor-pointer transition-all ${
                    active ? 'border-accent ring-2 ring-accent/40' : 'border-border hover:border-accent/60'
                  }`}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: p.background,
                      backgroundSize: p.id === 'grid' ? '16px 16px' : 'cover',
                    }}
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-black/45 text-white text-[10px] py-0.5 truncate px-1">
                    {p.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Image Upload (Drag & Drop) or URL */}
        <div className="space-y-2.5 p-3.5 rounded-md bg-bg border border-border">
          <div className="text-xs font-semibold text-muted flex items-center gap-1.5">
            <Image className="w-3.5 h-3.5" /> Ảnh tuỳ chỉnh
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            onDragOver={handleDragOver}
            onDragEnter={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`w-full py-5 px-4 rounded-md border-2 border-dashed flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer ${
              dragging
                ? 'border-accent bg-accent-soft text-accent-text'
                : 'border-border bg-surface hover:border-accent/60 text-muted hover:text-text'
            }`}
          >
            <Upload className={`w-5 h-5 ${dragging ? 'text-accent' : ''}`} />
            <span className="text-xs font-medium text-text">
              {dragging ? 'Thả ảnh vào đây để cài làm hình nền' : 'Kéo & thả ảnh vào đây hoặc bấm để chọn file'}
            </span>
            <span className="text-[11px] text-muted">Hỗ trợ JPG, PNG, WebP (tự động nén cho vừa trình duyệt)</span>
          </button>
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Hoặc dán URL ảnh https://…"
              className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-surface border border-border rounded-md text-text"
            />
            <Button variant="secondary" size="sm" onClick={handleApplyUrl}>
              Áp dụng
            </Button>
          </div>
        </div>

        {/* Sliders */}
        {config.mode !== 'none' && (
          <div className="space-y-3">
            <label className="block">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">Độ đậm hình nền</span>
                <span className="font-mono text-text">{config.opacity}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={config.opacity}
                onChange={(e) => setConfig({ opacity: Number(e.target.value) })}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">Độ mờ (blur)</span>
                <span className="font-mono text-text">{config.blur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                value={config.blur}
                onChange={(e) => setConfig({ blur: Number(e.target.value) })}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              resetWallpaper();
              setUrlInput('');
              notify('Đã xoá hình nền.', 'info');
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Đặt lại mặc định
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            Xong
          </Button>
        </div>
      </div>
    </Modal>
  );
};
