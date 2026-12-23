import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export interface WallpaperPreset {
  id: string;
  label: string;
  background: string;
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: 'ocean',
    label: 'Xanh mực',
    background:
      'radial-gradient(circle at 15% 20%, rgba(59, 130, 246, 0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(14, 165, 233, 0.28), transparent 50%), linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0ea5e9 100%)',
  },
  {
    id: 'sunrise',
    label: 'Bình minh',
    background:
      'radial-gradient(circle at 20% 25%, rgba(251, 146, 60, 0.4), transparent 50%), radial-gradient(circle at 80% 75%, rgba(244, 63, 94, 0.3), transparent 50%), linear-gradient(135deg, #fef3c7 0%, #fed7aa 45%, #fecdd3 100%)',
  },
  {
    id: 'forest',
    label: 'Rừng thông',
    background:
      'radial-gradient(circle at 25% 15%, rgba(16, 185, 129, 0.32), transparent 50%), radial-gradient(circle at 80% 85%, rgba(20, 184, 166, 0.3), transparent 50%), linear-gradient(135deg, #064e3b 0%, #065f46 50%, #0f766e 100%)',
  },
  {
    id: 'lavender',
    label: 'Oải hương',
    background:
      'radial-gradient(circle at 15% 80%, rgba(139, 92, 246, 0.35), transparent 48%), radial-gradient(circle at 85% 20%, rgba(236, 72, 153, 0.25), transparent 48%), linear-gradient(135deg, #e0e7ff 0%, #ede9fe 50%, #fce7f3 100%)',
  },
  {
    id: 'grid',
    label: 'Lưới học tập',
    background:
      'linear-gradient(to right, rgba(100, 116, 139, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 116, 139, 0.16) 1px, transparent 1px)',
  },
  {
    id: 'night',
    label: 'Đêm yên tĩnh',
    background:
      'radial-gradient(circle at 75% 20%, rgba(96, 165, 250, 0.28), transparent 42%), radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.25), transparent 45%), linear-gradient(160deg, #020617 0%, #0f172a 55%, #1e293b 100%)',
  },
];

export type WallpaperMode = 'none' | 'preset' | 'custom';

export interface WallpaperConfig {
  mode: WallpaperMode;
  presetId: string;
  customUrl: string;
  /** 10..100 — strength of background image/gradient */
  opacity: number;
  /** 0..20 px */
  blur: number;
}

const DEFAULT_CONFIG: WallpaperConfig = {
  mode: 'none',
  presetId: 'ocean',
  customUrl: '',
  opacity: 40,
  blur: 0,
};

const STORAGE_KEY = 'sv.wallpaper';

function loadConfig(): WallpaperConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<WallpaperConfig>;
    return {
      mode: parsed.mode === 'preset' || parsed.mode === 'custom' ? parsed.mode : 'none',
      presetId: typeof parsed.presetId === 'string' ? parsed.presetId : 'ocean',
      customUrl: typeof parsed.customUrl === 'string' ? parsed.customUrl : '',
      opacity: typeof parsed.opacity === 'number' ? Math.min(100, Math.max(10, parsed.opacity)) : 40,
      blur: typeof parsed.blur === 'number' ? Math.min(20, Math.max(0, parsed.blur)) : 0,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

interface WallpaperContextValue {
  config: WallpaperConfig;
  setConfig: (patch: Partial<WallpaperConfig>) => void;
  resetWallpaper: () => void;
}

const WallpaperContext = createContext<WallpaperContextValue | null>(null);

export const WallpaperProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<WallpaperConfig>(loadConfig);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore quota error
    }
  }, [config]);

  const setConfig = useCallback((patch: Partial<WallpaperConfig>) => {
    setConfigState((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetWallpaper = useCallback(() => {
    setConfigState(DEFAULT_CONFIG);
  }, []);

  const value = useMemo(() => ({ config, setConfig, resetWallpaper }), [config, setConfig, resetWallpaper]);

  return <WallpaperContext.Provider value={value}>{children}</WallpaperContext.Provider>;
};

export function useWallpaper(): WallpaperContextValue {
  const ctx = useContext(WallpaperContext);
  if (!ctx) throw new Error('useWallpaper must be used inside WallpaperProvider');
  return ctx;
}

export const WallpaperBackdrop: React.FC = () => {
  const { config } = useWallpaper();
  if (config.mode === 'none') return null;

  const isPreset = config.mode === 'preset';
  const preset = WALLPAPER_PRESETS.find((p) => p.id === config.presetId) ?? WALLPAPER_PRESETS[0];
  const isCustom = config.mode === 'custom' && config.customUrl.trim().length > 0;
  if (config.mode === 'custom' && !isCustom) return null;

  const style: React.CSSProperties = isPreset
    ? {
        backgroundImage: preset.background,
        backgroundSize: preset.id === 'grid' ? '32px 32px' : 'cover',
        opacity: config.opacity / 100,
        filter: config.blur > 0 ? `blur(${config.blur}px)` : undefined,
        transform: config.blur > 0 ? 'scale(1.04)' : undefined,
      }
    : {
        backgroundImage: `url("${config.customUrl.replace(/"/g, '\\"')}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        opacity: config.opacity / 100,
        filter: config.blur > 0 ? `blur(${config.blur}px)` : undefined,
        transform: config.blur > 0 ? 'scale(1.05)' : undefined,
      };

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden sv-no-print"
      aria-hidden="true"
    >
      <div className="absolute inset-0 transition-opacity duration-200" style={style} />
    </div>
  );
};
