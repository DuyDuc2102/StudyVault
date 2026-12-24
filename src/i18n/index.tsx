import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type Lang = 'vi' | 'en';

const vi = {
  'app.name': 'StudyVault',
  'app.tagline': 'Kho tài liệu học tập cá nhân của DuyDuc2102',
  'nav.home': 'Trang chủ',
  'nav.manage': 'Quản lý',
  'nav.import': 'Nhập AI',
  'nav.agent': 'AI của bạn',
  'nav.progress': 'Tiến độ',
  'nav.search': 'Tìm kiếm',
  'nav.help': 'Hướng dẫn',
  'nav.wallpaper': 'Hình nền',
  'nav.expandSidebar': 'Mở rộng thanh bên',
  'nav.collapseSidebar': 'Thu gọn thanh bên',
  'nav.switchLang': 'Đổi ngôn ngữ',
  'nav.switchTheme': 'Đổi giao diện',
  'theme.light': 'Sáng',
  'theme.dark': 'Tối',
  'theme.system': 'Theo máy',
  'common.save': 'Lưu',
  'common.cancel': 'Huỷ',
  'common.delete': 'Xoá',
  'common.edit': 'Sửa',
  'common.create': 'Tạo mới',
  'common.close': 'Đóng',
  'common.copy': 'Sao chép',
  'common.copied': 'Đã chép ✓',
  'common.back': 'Quay lại',
  'common.next': 'Tiếp tục',
  'common.searchPlaceholder': 'Tìm không gian, bài học, câu hỏi…',
  'common.loading': 'Đang tải…',
  'common.export': 'Xuất dữ liệu',
  'common.import': 'Nhập dữ liệu',
  'common.confirm': 'Xác nhận',
  'home.recent': 'Tiếp tục học',
  'home.spaces': 'Không gian học tập',
  'home.newSpace': 'Tạo không gian',
  'home.backup': 'Sao lưu / Khôi phục JSON',
  'home.empty': 'Chưa có không gian học tập nào.',
  'vis.public': 'Công khai',
  'vis.password': 'Mật khẩu',
  'vis.private': 'Riêng tư',
  'type.quiz': 'Quiz',
  'type.lesson': 'Bài học',
  'type.pdf': 'PDF',
  'type.html': 'HTML',
  'type.link': 'Liên kết',
  'quiz.setup': 'Thiết lập',
  'quiz.practice': 'Luyện tập',
  'quiz.review': 'Làm xong mới chấm',
  'quiz.exam': 'Thi thử',
  'quiz.bank': 'Kho đáp án',
  'quiz.start': 'Bắt đầu',
  'quiz.submit': 'Nộp bài',
  'quiz.retryWrong': 'Làm lại câu sai',
  'quiz.retryAll': 'Làm lại đề này',
  'quiz.correct': 'Đúng',
  'quiz.wrong': 'Sai',
  'quiz.skipped': 'Bỏ trống',
  'quiz.time': 'Thời gian',
  'quiz.flag': 'Đánh dấu',
  'quiz.resume': 'Tiếp tục bài làm dở',
  'quiz.discard': 'Bỏ bài dở',
  'lesson.toc': 'Mục lục',
  'lesson.paged': 'Trang A4',
  'lesson.flow': 'Cuộn liền mạch',
  'lesson.print': 'In / Lưu PDF',
  'lesson.readAloud': 'Đọc to',
  'lesson.edit': 'Soạn thảo',
} as const;

export type TranslationKey = keyof typeof vi;

const en: Record<TranslationKey, string> = {
  'app.name': 'StudyVault',
  'app.tagline': 'Personal study hub by DuyDuc2102',
  'nav.home': 'Home',
  'nav.manage': 'Manage',
  'nav.import': 'AI Import',
  'nav.agent': 'Your AI',
  'nav.progress': 'Progress',
  'nav.search': 'Search',
  'nav.help': 'Help',
  'nav.wallpaper': 'Wallpaper',
  'nav.expandSidebar': 'Expand sidebar',
  'nav.collapseSidebar': 'Collapse sidebar',
  'nav.switchLang': 'Switch language',
  'nav.switchTheme': 'Switch theme',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.system': 'System',
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.create': 'Create',
  'common.close': 'Close',
  'common.copy': 'Copy',
  'common.copied': 'Copied ✓',
  'common.back': 'Back',
  'common.next': 'Next',
  'common.searchPlaceholder': 'Search spaces, lessons, questions…',
  'common.loading': 'Loading…',
  'common.export': 'Export data',
  'common.import': 'Import data',
  'common.confirm': 'Confirm',
  'home.recent': 'Continue learning',
  'home.spaces': 'Study spaces',
  'home.newSpace': 'New space',
  'home.backup': 'Backup / Restore JSON',
  'home.empty': 'No study spaces yet.',
  'vis.public': 'Public',
  'vis.password': 'Password',
  'vis.private': 'Private',
  'type.quiz': 'Quiz',
  'type.lesson': 'Lesson',
  'type.pdf': 'PDF',
  'type.html': 'HTML',
  'type.link': 'Link',
  'quiz.setup': 'Setup',
  'quiz.practice': 'Practice',
  'quiz.review': 'Grade on submit',
  'quiz.exam': 'Exam',
  'quiz.bank': 'Answer bank',
  'quiz.start': 'Start',
  'quiz.submit': 'Submit',
  'quiz.retryWrong': 'Retry wrong',
  'quiz.retryAll': 'Retake quiz',
  'quiz.correct': 'Correct',
  'quiz.wrong': 'Wrong',
  'quiz.skipped': 'Skipped',
  'quiz.time': 'Time',
  'quiz.flag': 'Flag',
  'quiz.resume': 'Resume saved session',
  'quiz.discard': 'Discard',
  'lesson.toc': 'Contents',
  'lesson.paged': 'A4 Pages',
  'lesson.flow': 'Continuous',
  'lesson.print': 'Print / PDF',
  'lesson.readAloud': 'Read aloud',
  'lesson.edit': 'Edit',
};

const DICTS: Record<Lang, Record<TranslationKey, string>> = { vi, en };

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function loadLang(): Lang {
  try {
    const v = localStorage.getItem('sv.lang');
    if (v === 'en' || v === 'vi') return v;
  } catch {
    // ignore
  }
  return 'vi';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(loadLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('sv.lang', next);
    } catch {
      // ignore
    }
    document.documentElement.setAttribute('lang', next);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  }, [lang, setLang]);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      let str = DICTS[lang][key] ?? vi[key] ?? key;
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          str = str.replaceAll(`{${k}}`, String(v));
        }
      }
      return str;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, setLang, toggleLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
