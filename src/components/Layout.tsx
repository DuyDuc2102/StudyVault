import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  Bot,
  ChevronDown,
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
import { PROMPT_TEMPLATES } from '../ai/templates';
import { useI18n } from '../i18n';
import { useVaultStore } from '../store/useVaultStore';
import { useTheme } from '../theme/ThemeProvider';
import { WallpaperBackdrop } from '../theme/WallpaperProvider';
import { SpaceIcon } from './SpaceIcon';
import { WallpaperModal } from './WallpaperModal';

const SIDEBAR_STORAGE_KEY = 'sv.sidebar';

function loadSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'mini';
  } catch {
    return false;
  }
}

interface NavSubItem {
  key: string;
  to: string;
  label: string;
  icon?: React.ReactNode;
  active: boolean;
}

interface NavItem {
  id: string;
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (path: string) => boolean;
  subItems: NavSubItem[];
}

export const Layout: React.FC<{ children: React.ReactNode; fullWidth?: boolean }> = ({
  children,
  fullWidth = false,
}) => {
  const { t, lang, toggleLang } = useI18n();
  const { resolved, cycleTheme } = useTheme();
  const { vault, progress } = useVaultStore();
  const loc = useLocation();
  const navigate = useNavigate();
  const [wallpaperOpen, setWallpaperOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(loadSidebarCollapsed);
  const [flyout, setFlyout] = useState<{ id: string; top: number } | null>(null);
  const closeTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const navItems = useMemo<NavItem[]>(() => {
    const searchParams = new URLSearchParams(loc.search);
    const activeSpaceParam = searchParams.get('space') ?? vault.spaces[0]?.id;
    const activeTemplateParam = searchParams.get('template') ?? PROMPT_TEMPLATES[0].id;

    return [
      {
        id: 'home',
        to: '/',
        label: t('nav.home'),
        icon: Home,
        match: (p: string) => p === '/' || p.startsWith('/s/'),
        subItems: vault.spaces.map((space) => ({
          key: `home-${space.id}`,
          to: `/s/${space.slug}`,
          label: space.title,
          icon: (
            <SpaceIcon
              icon={space.icon}
              alt={space.title}
              className="text-xs leading-none"
              imgClassName="w-4 h-4 rounded object-cover shrink-0"
            />
          ),
          active: loc.pathname === `/s/${space.slug}` || loc.pathname.startsWith(`/s/${space.slug}/`),
        })),
      },
      {
        id: 'manage',
        to: '/manage',
        label: t('nav.manage'),
        icon: FolderKanban,
        match: (p: string) => p.startsWith('/manage'),
        subItems: vault.spaces.map((space) => ({
          key: `manage-${space.id}`,
          to: `/manage?space=${space.id}`,
          label: space.title,
          icon: (
            <SpaceIcon
              icon={space.icon}
              alt={space.title}
              className="text-xs leading-none"
              imgClassName="w-4 h-4 rounded object-cover shrink-0"
            />
          ),
          active: loc.pathname === '/manage' && activeSpaceParam === space.id,
        })),
      },
      {
        id: 'import',
        to: '/import',
        label: t('nav.import'),
        icon: Sparkles,
        match: (p: string) => p.startsWith('/import'),
        subItems: PROMPT_TEMPLATES.map((tpl) => ({
          key: `import-${tpl.id}`,
          to: `/import?template=${tpl.id}`,
          label: tpl.title,
          active: loc.pathname.startsWith('/import') && activeTemplateParam === tpl.id,
        })),
      },
      {
        id: 'agent',
        to: '/agent',
        label: t('nav.agent'),
        icon: Bot,
        match: (p: string) => p.startsWith('/agent'),
        subItems: PROMPT_TEMPLATES.map((tpl) => ({
          key: `agent-${tpl.id}`,
          to: `/agent?template=${tpl.id}`,
          label: tpl.title,
          active: loc.pathname.startsWith('/agent') && activeTemplateParam === tpl.id,
        })),
      },
      {
        id: 'progress',
        to: '/me',
        label: t('nav.progress'),
        icon: TrendingUp,
        match: (p: string) => p.startsWith('/me'),
        subItems: progress.recent.slice(0, 5).map((r) => ({
          key: `recent-${r.spaceSlug}-${r.itemSlug}`,
          to: `/s/${r.spaceSlug}/${r.itemSlug}`,
          label: r.title,
          active: loc.pathname === `/s/${r.spaceSlug}/${r.itemSlug}`,
        })),
      },
    ];
  }, [t, vault.spaces, progress.recent, loc.pathname, loc.search]);

  const [expandedId, setExpandedId] = useState<string | null>(() => {
    const matched = navItems.find((item) => item.match(loc.pathname) && item.subItems.length > 0);
    return matched?.id ?? null;
  });

  useEffect(() => {
    const matched = navItems.find((item) => item.match(loc.pathname) && item.subItems.length > 0);
    if (matched) {
      setExpandedId(matched.id);
    }
    // Only auto-expand when navigating between pathnames
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname]);

  useEffect(() => {
    setFlyout(null);
  }, [loc.pathname, loc.search, collapsed]);

  const clearFlyoutTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openFlyout = (id: string, target: HTMLElement) => {
    clearFlyoutTimer();
    const rect = target.getBoundingClientRect();
    const top = Math.max(8, Math.min(rect.top, window.innerHeight - 260));
    setFlyout({ id, top });
  };

  const scheduleCloseFlyout = () => {
    clearFlyoutTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setFlyout(null);
    }, 120);
  };

  const activeFlyoutItem = flyout ? navItems.find((i) => i.id === flyout.id) ?? null : null;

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
            className={`rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer flex items-center justify-center shrink-0 transition-all duration-150 ease-out ${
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
            const hasSub = item.subItems.length > 0;
            const isExpanded = !collapsed && hasSub && expandedId === item.id;

            if (collapsed) {
              return (
                <div
                  key={item.to}
                  onMouseEnter={(e) => openFlyout(item.id, e.currentTarget)}
                  onMouseLeave={scheduleCloseFlyout}
                >
                  <Link
                    to={item.to}
                    aria-label={item.label}
                    className={`group flex items-center justify-center w-10 h-10 rounded-md text-sm font-medium transition-all duration-150 ease-out ${
                      active
                        ? 'bg-accent-soft text-accent-text'
                        : 'text-muted hover:text-text hover:bg-surface-2'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
                  </Link>
                </div>
              );
            }

            return (
              <div key={item.to} className="w-full">
                <div
                  className={`group flex items-center rounded-md text-sm font-medium transition-all duration-150 ease-out ${
                    active
                      ? 'bg-accent-soft text-accent-text'
                      : 'text-muted hover:text-text hover:bg-surface-2'
                  }`}
                >
                  <Link
                    to={item.to}
                    onClick={() => {
                      if (hasSub) setExpandedId(item.id);
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 flex-1 min-w-0"
                  >
                    <Icon className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                  {hasSub && (
                    <button
                      type="button"
                      onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? `Thu gọn ${item.label}` : `Mở rộng ${item.label}`}
                      className="p-1.5 mr-1 rounded hover:bg-surface/60 cursor-pointer shrink-0 transition-colors"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasSub && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-4 pl-2.5 border-l border-border/80 mt-1 mb-1 space-y-0.5">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.key}
                            to={sub.to}
                            tabIndex={isExpanded ? 0 : -1}
                            title={sub.label}
                            className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition-all duration-150 ease-out hover:translate-x-0.5 motion-reduce:hover:translate-x-0 ${
                              sub.active
                                ? 'bg-accent-soft/70 text-accent-text font-medium'
                                : 'text-muted hover:text-text hover:bg-surface-2'
                            }`}
                          >
                            {sub.icon ? (
                              <span className="w-4 h-4 flex items-center justify-center shrink-0">
                                {sub.icon}
                              </span>
                            ) : (
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  sub.active ? 'bg-accent' : 'bg-muted/50'
                                }`}
                              />
                            )}
                            <span className="truncate">{sub.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mini mode hover flyout */}
        {collapsed && flyout && activeFlyoutItem && (
          <div
            className="fixed z-50 left-[68px] pl-1.5"
            style={{ top: flyout.top }}
            onMouseEnter={clearFlyoutTimer}
            onMouseLeave={scheduleCloseFlyout}
          >
            <div className="w-56 max-h-[60vh] overflow-y-auto bg-surface/95 backdrop-blur border border-border rounded-lg shadow-md p-1.5 sv-flyout-in">
              <Link
                to={activeFlyoutItem.to}
                onClick={() => setFlyout(null)}
                className="flex items-center gap-2 px-2.5 py-2 rounded-md text-sm font-semibold text-text hover:bg-surface-2 transition-colors"
              >
                <activeFlyoutItem.icon className="w-4 h-4 shrink-0 text-accent" />
                <span className="truncate">{activeFlyoutItem.label}</span>
              </Link>
              {activeFlyoutItem.subItems.length > 0 && (
                <div className="mt-1 pt-1 border-t border-border/80 space-y-0.5">
                  {activeFlyoutItem.subItems.map((sub) => (
                    <Link
                      key={sub.key}
                      to={sub.to}
                      onClick={() => setFlyout(null)}
                      title={sub.label}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-all duration-150 ease-out hover:translate-x-0.5 motion-reduce:hover:translate-x-0 ${
                        sub.active
                          ? 'bg-accent-soft/70 text-accent-text font-medium'
                          : 'text-muted hover:text-text hover:bg-surface-2'
                      }`}
                    >
                      {sub.icon ? (
                        <span className="w-4 h-4 flex items-center justify-center shrink-0">
                          {sub.icon}
                        </span>
                      ) : (
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            sub.active ? 'bg-accent' : 'bg-muted/50'
                          }`}
                        />
                      )}
                      <span className="truncate">{sub.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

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
            className={`group flex items-center rounded-md text-sm font-medium transition-all duration-150 ease-out ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full'
            } ${
              searchActive
                ? 'bg-accent-soft text-accent-text'
                : 'text-muted hover:text-text hover:bg-surface-2'
            }`}
          >
            <Search className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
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
            className={`group flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-all duration-150 ease-out ${
              collapsed
                ? 'justify-center w-10 h-10 text-xs font-semibold'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            {collapsed ? (
              <span>{lang.toUpperCase()}</span>
            ) : (
              <>
                <Languages className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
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
            className={`group flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-all duration-150 ease-out ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
            {!collapsed && <span className="truncate">{t('nav.wallpaper')}</span>}
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            title={collapsed ? `${t('nav.switchTheme')}: ${themeLabel}` : undefined}
            aria-label={t('nav.switchTheme')}
            className={`group flex items-center rounded-md text-sm font-medium text-muted hover:text-text hover:bg-surface-2 cursor-pointer transition-all duration-150 ease-out ${
              collapsed
                ? 'justify-center w-10 h-10'
                : 'gap-2.5 px-3 py-2 w-full text-left'
            }`}
          >
            {resolved === 'dark' ? (
              <Sun className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
            ) : (
              <Moon className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transition-none" />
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
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 min-w-[40px] min-h-[40px] flex items-center justify-center transition-colors duration-150 active:scale-95 motion-reduce:active:scale-100"
              aria-label={t('nav.search')}
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              className="px-2 py-1.5 rounded-md text-xs font-semibold text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-h-[38px] min-w-[38px] transition-colors duration-150 active:scale-95 motion-reduce:active:scale-100"
              aria-label={t('nav.switchLang')}
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setWallpaperOpen(true)}
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center transition-colors duration-150 active:scale-95 motion-reduce:active:scale-100"
              aria-label={t('nav.wallpaper')}
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center transition-colors duration-150 active:scale-95 motion-reduce:active:scale-100"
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
        <div key={loc.pathname} className="sv-page-in">
          {children}
        </div>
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
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium min-h-[44px] transition-colors duration-150 active:scale-95 motion-reduce:active:scale-100 ${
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
