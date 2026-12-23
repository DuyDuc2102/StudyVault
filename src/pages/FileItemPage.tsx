import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  Link2,
  Maximize2,
  Minimize2,
  Upload,
} from 'lucide-react';
import { EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useNotify } from '../components/ui/Toast';
import { getFileBlob, saveFileBlob } from '../lib/fileDb';
import { randomId } from '../lib/text';
import { useVaultStore } from '../store/useVaultStore';
import { useTheme } from '../theme/ThemeProvider';

export const FileItemPage: React.FC = () => {
  const { spaceSlug, itemSlug } = useParams();
  const navigate = useNavigate();
  const { vault, updateItem, pushRecent } = useVaultStore();
  const { resolved } = useTheme();
  const { notify } = useNotify();

  const space = vault.spaces.find((s) => s.slug === spaceSlug);
  const item = space ? vault.items.find((i) => i.spaceId === space.id && i.slug === itemSlug) : undefined;

  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [htmlContent, setHtmlContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const syncTheme = useCallback(() => {
    try {
      iframeRef.current?.contentWindow?.postMessage({ type: 'sv-theme', theme: resolved }, '*');
    } catch {
      // ignore cross-origin postMessage errors
    }
  }, [resolved]);

  useEffect(() => {
    syncTheme();
  }, [syncTheme]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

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
    let activeUrl: string | null = null;
    if (!item?.file?.fileId) {
      setObjectUrl(null);
      setHtmlContent(null);
      return;
    }
    setLoading(true);
    getFileBlob(item.file.fileId)
      .then(async (rec) => {
        if (!rec) return;
        if (item.type === 'pdf') {
          activeUrl = URL.createObjectURL(rec.blob);
          setObjectUrl(activeUrl);
        } else if (item.type === 'html') {
          const text = await rec.blob.text();
          setHtmlContent(text);
        }
      })
      .finally(() => setLoading(false));

    return () => {
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, [item?.file?.fileId, item?.type]);

  const staticHtmlSrc = useMemo(() => {
    if (!item || item.type !== 'html' || !item.url || item.file?.fileId) return null;
    const sep = item.url.includes('?') ? '&' : '?';
    return `${item.url}${sep}theme=${resolved}`;
    // Keep initial theme in URL; live theme changes go through postMessage so the iframe doesn't reload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.id, item?.type, item?.url, item?.file?.fileId]);

  if (!space || !item) {
    return (
      <EmptyState
        title="Không tìm thấy tài liệu"
        action={
          <Button variant="primary" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" /> Về trang chủ
          </Button>
        }
      />
    );
  }

  const handleUpload = async (file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      notify('File vượt quá giới hạn 50 MB.', 'error');
      return;
    }
    const fileId = item.file?.fileId ?? randomId('file');
    await saveFileBlob(fileId, file, file.name, file.type);
    updateItem(item.id, {
      file: {
        fileId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        allowDownload: item.file?.allowDownload ?? true,
        updatedAt: new Date().toISOString(),
      },
    });
    notify('Đã lưu file vào trình duyệt (IndexedDB).', 'success');
  };

  if (item.type === 'link') {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-4">
        <Link to={`/s/${space.slug}`} className="inline-flex items-center gap-1 text-xs text-muted hover:text-text">
          <ArrowLeft className="w-3.5 h-3.5" /> {space.title}
        </Link>
        <div className="p-6 bg-surface border border-border rounded-lg space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-md bg-accent-soft text-accent-text flex items-center justify-center">
              <Link2 className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl font-semibold text-text">{item.title}</h1>
              {item.summary && <p className="text-sm text-muted mt-0.5">{item.summary}</p>}
            </div>
          </div>
          {item.url ? (
            <div className="p-3 bg-bg border border-border rounded-md flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-muted truncate">{item.url}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-accent text-white text-sm font-medium shrink-0 hover:bg-accent-hover"
              >
                Mở liên kết <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <p className="text-sm text-muted">Chưa có URL.</p>
          )}
        </div>
      </div>
    );
  }

  const pdfSrc = objectUrl ?? (!item.file?.fileId && item.type === 'pdf' ? item.url ?? null : null);
  const canUpload = !item.url || Boolean(item.file);
  const openTabHref = item.url ?? null;

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 bg-bg p-3 flex flex-col gap-3'
          : 'flex flex-col h-[calc(100vh-8.5rem)] md:h-[calc(100vh-4rem)] gap-3'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border shrink-0">
        <div className="min-w-0">
          <Link to={`/s/${space.slug}`} className="inline-flex items-center gap-1 text-xs text-muted hover:text-text">
            <ArrowLeft className="w-3.5 h-3.5" /> {space.title}
          </Link>
          <h1 className="text-lg font-semibold text-text truncate flex items-center gap-2">
            {item.type === 'pdf' ? <FileText className="w-4 h-4 text-accent" /> : <FileCode2 className="w-4 h-4 text-accent" />}
            {item.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canUpload && (
            <>
              <input
                ref={fileRef}
                type="file"
                accept={item.type === 'pdf' ? 'application/pdf,.pdf' : 'text/html,.html,.htm'}
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                  e.target.value = '';
                }}
              />
              <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
                <Upload className="w-4 h-4" /> {item.file ? 'Thay file' : 'Tải file lên'}
              </Button>
            </>
          )}
          {item.type === 'pdf' && pdfSrc && item.file?.allowDownload !== false && (
            <a
              href={pdfSrc}
              download={item.file?.fileName || `${item.slug}.pdf`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-xs font-medium hover:bg-surface-2"
            >
              <Download className="w-4 h-4" /> Tải về
            </a>
          )}
          {openTabHref && (
            <a
              href={openTabHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-xs font-medium hover:bg-surface-2"
            >
              <ExternalLink className="w-4 h-4" /> Mở tab mới
            </a>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setFullscreen((v) => !v)}
            aria-label={fullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          >
            {fullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" /> Thu nhỏ
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" /> Toàn màn hình
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-surface border border-border rounded-lg overflow-hidden">
        {loading ? (
          <div className="h-full flex items-center justify-center text-sm text-muted">Đang tải tài liệu…</div>
        ) : item.type === 'pdf' && pdfSrc ? (
          <iframe src={pdfSrc} title={item.title} className="w-full h-full border-0" />
        ) : item.type === 'html' && htmlContent !== null ? (
          <iframe
            srcDoc={htmlContent}
            sandbox="allow-scripts"
            title={item.title}
            className="w-full h-full border-0 bg-white"
          />
        ) : item.type === 'html' && staticHtmlSrc ? (
          <iframe
            ref={iframeRef}
            src={staticHtmlSrc}
            onLoad={syncTheme}
            title={item.title}
            className="w-full h-full border-0 bg-bg"
          />
        ) : (
          <div className="h-full flex items-center justify-center p-6">
            <EmptyState
              icon={item.type === 'pdf' ? <FileText className="w-10 h-10" /> : <FileCode2 className="w-10 h-10" />}
              title={`Chưa có file ${item.type.toUpperCase()}`}
              description="File được lưu trực tiếp trong IndexedDB của trình duyệt (tối đa 50 MB)."
              action={
                <Button variant="primary" onClick={() => fileRef.current?.click()}>
                  <Upload className="w-4 h-4" /> Chọn file {item.type.toUpperCase()}
                </Button>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};
