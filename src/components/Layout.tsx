import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  BookOpen,
  Bot,
  FolderKanban,
  Home,
  Moon,
  Search,
  Sparkles,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { useTheme } from '../theme/ThemeProvider';

export const Layout: React.FC<{ children: React.ReactNode; fullWidth?: boolean }> = ({
  children,
  fullWidth = false,
}) => {
  const { t, lang, toggleLang } = useI18n();
  const { resolved, cycleTheme } = useTheme();
  const loc = useLocation();
  const navigate = useNavigate();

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

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <header className="sticky top-0 z-40 h-14 bg-surface/95 backdrop-blur border-b border-border sv-no-print">
        <div className="h-full max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 font-semibold text-base text-text shrink-0">
            <span className="w-7 h-7 rounded-md bg-accent text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </span>
            <span>{t('app.name')}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Điều hướng chính">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.match(loc.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    active ? 'bg-accent-soft text-accent-text' : 'text-muted hover:text-text hover:bg-surface-2'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <Link
              to="/search"
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={t('nav.search')}
              data-tooltip="Tìm kiếm (/)"
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              className="px-2 py-1.5 rounded-md text-xs font-semibold text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-h-[38px] min-w-[38px]"
              aria-label="Đổi ngôn ngữ"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Đổi giao diện sáng/tối"
            >
              {resolved === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className={`flex-1 pb-20 md:pb-10 ${fullWidth ? '' : 'max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6'}`}>
        {children}
      </main>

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
