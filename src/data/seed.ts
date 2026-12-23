import type { ProgressStore, QuizSection, VaultStore } from '../types/studyvault';
import trietSectionsRaw from './triet-gk1.json';

const trietSections = trietSectionsRaw as QuizSection[];

const NOW = new Date().toISOString();

export function createSeedVault(): VaultStore {
  return {
    version: 1,
    spaces: [
      {
        id: 'space_triet_gk1',
        slug: 'triet-gk1',
        title: 'Triết học Mác – Lênin',
        description:
          'Ngân hàng câu hỏi ôn tập môn **Triết học Mác – Lênin** gồm **3 phần · 1.130 câu hỏi trắc nghiệm** (đã lọc trùng).\n\n- **Phần 1**: 282 câu\n- **Phần 2**: 553 câu\n- **S200**: 295 câu\n\nHỗ trợ **Luyện tập**, **Thi thử**, lọc **khoảng câu**, **Kho đáp án**, tìm không dấu và giữ nguyên thứ tự cho **54 câu** có `lockOptions`.',
        color: 'indigo',
        icon: './triet-logo.jpg',
        visibility: 'public',
        listed: true,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
      },
      {
        id: 'space_toan_cc1',
        slug: 'toan-cc1',
        title: 'Toán Cao Cấp',
        description:
          'Ứng dụng ôn tập cuối kỳ **Toán Cao Cấp (CKTCC1)** tích hợp đầy đủ **5 chuyên mục** và **2 tài liệu PDF**.\n\n- **Lộ trình 7 ngày**: theo dõi tiến độ từng ngày theo ma trận 25 câu\n- **Công thức & Ví dụ**: tổng hợp lý thuyết, mẹo tránh bẫy, hiển thị KaTeX\n- **Luyện tập & BT Slide**: luyện tập có lời giải chi tiết\n- **Đề thi thử 25 câu** & **Kho BT + Đề minh họa**: hỗ trợ luyện tập và thi thử bấm giờ',
        color: 'sky',
        icon: './toan-logo.jpg',
        visibility: 'public',
        listed: true,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
      },
    ],
    items: [
      {
        id: 'item_triet_ngan_hang',
        spaceId: 'space_triet_gk1',
        slug: 'ngan-hang-cau-hoi',
        type: 'quiz',
        title: 'Ngân hàng câu hỏi · Triết học Mác – Lênin',
        summary:
          '1.130 câu trắc nghiệm đã lọc trùng, chia 3 phần (Phần 1: 282 câu · Phần 2: 553 câu · S200: 295 câu), giữ nguyên 54 câu khoá thứ tự phương án.',
        groupLabel: 'Ôn thi',
        order: 0,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
        quiz: {
          sections: trietSections,
          settings: {
            modes: 'both',
            defaultTimeMinutes: 45,
            showExplanationInExam: true,
            openBank: true,
          },
        },
      },
      {
        id: 'item_toan_cc1_app',
        spaceId: 'space_toan_cc1',
        slug: 'on-tap-cuoi-ky',
        type: 'html',
        title: 'Ôn tập cuối kỳ · Toán Cao Cấp (CKTCC1)',
        summary:
          'Lộ trình 7 ngày, Công thức & Ví dụ (KaTeX), Luyện tập & BT Slide, Đề thi thử 25 câu và Kho BT + Đề minh họa.',
        groupLabel: 'Ôn thi cuối kỳ',
        order: 0,
        status: 'published',
        url: './cktcc1/index.html?embed=1',
        createdAt: NOW,
        updatedAt: NOW,
      },
      {
        id: 'item_toan_cc1_giaotrinh',
        spaceId: 'space_toan_cc1',
        slug: 'giao-trinh-on-tap',
        type: 'pdf',
        title: 'Giáo trình ôn tập CKTCC1 (PDF)',
        summary:
          'Tài liệu tổng hợp lý thuyết, công thức và bài tập ôn thi cuối kỳ Toán Cao Cấp.',
        groupLabel: 'Tài liệu PDF',
        order: 1,
        status: 'published',
        url: './cktcc1/GiaoTrinh_OnTap_CKTCC1.pdf',
        createdAt: NOW,
        updatedAt: NOW,
      },
      {
        id: 'item_toan_cc1_casio',
        spaceId: 'space_toan_cc1',
        slug: 'meo-bam-may-tinh',
        type: 'pdf',
        title: 'Mẹo bấm máy tính CKTCC1 (PDF)',
        summary:
          'Hướng dẫn kỹ thuật bấm máy tính Casio/Vinacal giải nhanh trắc nghiệm Toán Cao Cấp.',
        groupLabel: 'Tài liệu PDF',
        order: 2,
        status: 'published',
        url: './cktcc1/Meo_Bam_May_Tinh_CKTCC1.pdf',
        createdAt: NOW,
        updatedAt: NOW,
      },
    ],
  };
}

export function createEmptyProgress(): ProgressStore {
  return {
    version: 1,
    attempts: [],
    wrongBank: {},
    sessions: {},
    readingPositions: {},
    recent: [],
    unlockedSpaces: {},
  };
}
