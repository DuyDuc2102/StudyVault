import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  Bot,
  FolderKanban,
  Home,
  Image as ImageIcon,
  Languages,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sparkles,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { useTheme } from '../theme/ThemeProvider';
import { WallpaperBackdrop } from '../theme/WallpaperProvider';
import { WallpaperModal } from './WallpaperModal';

const SIDEBAR_STORAGE_KEY = 'sv.sidebar';

function loadSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'mini';
  } catch {
    return false;
  }
}

export const Layout: React.FC<{ children: React.ReactNode; fullWidth?: boolean }> = ({
  children,
  fullWidth = false,
}) => {
  const { t, lang, toggleLang } = useI18n();
  const { resolved, cycleTheme } = useTheme();
  const loc = useLocation();
  const navigate = useNavigate();
  const [wallpaperOpen, setWallpaperOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(loadSidebarCollapsed);

  const toggleSidebar = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? 'mini' : 'full');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || target?.isContentEditable) return;
      e.preventDefault();
      navigate('/search');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home, match: (p: string) => p === '/' },
    { to: '/manage', label: t('nav.manage'), icon: FolderKanban, match: (p: string) => p.startsWith('/manage') },
    { to: '/import', label: t('nav.import'), icon: Sparkles, match: (p: string) => p.startsWith('/import') },
    { to: '/agent', label: t('nav.agent'), icon: Bot, match: (p: string) => p.startsWith('/agent') },
    { to: '/me', label: t('nav.progress'), icon: TrendingUp, match: (p: string) => p.startsWith('/me') },
  ];

  const themeLabel = resolved === 'dark' ? t('theme.light') : t('theme.dark');
  const toggleLabel = collapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar');
  const searchActive = loc.pathname.startsWith('/search');

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row bg-bg text-text">
      <WallpaperBackdrop />

      {/* Desktop left sidebar (>= 768px) */}
      <aside
        className={`hidden md:flex flex-col sticky top-0 h-screen shrink-0 z-40 bg-surface/90 backdrop-blur border-r border-border transition-[width] duration-200 ease-out motion-reduce:transition-none sv-no-print ${
          collapsed ? 'w-[68px]' : 'w-56'
        }`}
        aria-label="Thanh công cụ bên trái"
      >
        {/* Brand + collapse toggle */}
        <div
          className={`flex shrink-0 border-b border-border ${
            collapsed
              ? 'flex-col items-center gap-1.5 py-3 px-2'
              : 'h-14 items-center justify-between gap-2 px-3'
          }`}
        >
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-base text-text min-w-0"
            title={collapsed ? t('app.name') : undefined}
          >
            <img
              src="./logo.webp"
              alt="StudyVault"
              className="w-8 h-8 rounded-md object-cover border border-border shrink-0"
            />
            {!collapsed && <span className="truncate">{t('app.name')}</span>}
          </Link>

          <button
            type="button"
            onClick={toggleSidebar}
            className={`rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer flex items-center justify-center shrink-0 transition-colors ${
              collapsed ? 'w-9 h-8' : 'w-8 h-8'
            }`}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            title={toggleLabel}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Primary navigation */}
        <nav
          className={`flex-1 overflow-y-auto overflow-x-hidden py-3 flex flex-col gap-1 ${
            collapsed ? 'px-2 items-center' : 'px-2.5'
          }`}
          aria-label="Điều hướng chính"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(loc.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={`flex items-center rounded-md text-sm font-medium transition-colors ${
                  collapsed
                    ? 'justify-center w-10 h-10'
                    : 'gap-2.5 px-3 py-2 w-full'
                } ${
                  active
                    ? 'bg-accent-soft text-accent-text'
                    : 'text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom utility actions */}
        <div
          className={`shrink-0 border-t border-border py-2.5 flex flex-col gap-1 ${
            collapsed ? 'px-2 items-center' : 'px-2.5'
          }`}
        >
          <Link
            to="/search"
            title={collapsed ? `${t('nav.search')} (/)` : undefined}
            aria-label={t('nav.search')}
            className={`flex items-center rounded-md text-sm font-medium transition-colors ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full'
            } ${
              searchActive
                ? 'bg-accent-soft text-accent-text'
                : 'text-muted hover:text-text hover:bg-surface-2'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" />
            {!collapsed && (
              <>
                <span className="truncate flex-1">{t('nav.search')}</span>
                <kbd className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-surface-2 border border-border text-muted">
                  /
                </kbd>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleLang}
            title={collapsed ? `${t('nav.switchLang')} (${lang.toUpperCase()})` : undefined}
            aria-label={t('nav.switchLang')}
            className={`flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-colors ${
              collapsed
                ? 'justify-center w-10 h-10 text-xs font-semibold'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            {collapsed ? (
              <span>{lang.toUpperCase()}</span>
            ) : (
              <>
                <Languages className="w-4 h-4 shrink-0" />
                <span className="truncate flex-1">{t('nav.switchLang')}</span>
                <span className="text-xs font-semibold text-text">{lang.toUpperCase()}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setWallpaperOpen(true)}
            title={collapsed ? t('nav.wallpaper') : undefined}
            aria-label={t('nav.wallpaper')}
            className={`flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-colors ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">{t('nav.wallpaper')}</span>}
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            title={collapsed ? `${t('nav.switchTheme')}: ${themeLabel}` : undefined}
            aria-label={t('nav.switchTheme')}
            className={`flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-colors ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            {resolved === 'dark' ? (
              <Sun className="w-4 h-4 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 shrink-0" />
            )}
            {!collapsed && <span className="truncate">{themeLabel}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile top header (< 768px) */}
      <header className="md:hidden sticky top-0 z-40 h-14 bg-surface/90 backdrop-blur border-b border-border sv-no-print">
        <div className="h-full px-3 flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 font-semibold text-base text-text shrink-0">
            <img
              src="./logo.webp"
              alt="StudyVault"
              className="w-8 h-8 rounded-md object-cover border border-border"
            />
            <span>{t('app.name')}</span>
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            <Link
              to="/search"
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={t('nav.search')}
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              className="px-2 py-1.5 rounded-md text-xs font-semibold text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-h-[38px] min-w-[38px]"
              aria-label={t('nav.switchLang')}
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setWallpaperOpen(true)}
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={t('nav.wallpaper')}
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={t('nav.switchTheme')}
            >
              {resolved === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main
        className={`relative z-10 flex-1 min-w-0 pb-20 md:pb-10 ${
          fullWidth ? '' : 'max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6'
        }`}
      >
        {children}
      </main>

      <WallpaperModal open={wallpaperOpen} onClose={() => setWallpaperOpen(false)} />

      {/* Mobile bottom nav (< 768px) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-surface border-t border-border grid grid-cols-5 sv-no-print"
        aria-label="Điều hướng di động"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.match(loc.pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium min-h-[44px] ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
