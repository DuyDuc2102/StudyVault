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
