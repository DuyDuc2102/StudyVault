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
        title: 'Triết học Mác – Lênin · Giữa kỳ 1',
        description:
          'Ngân hàng câu hỏi ôn tập môn **Triết học Mác – Lênin** (Giữa kỳ 1) gồm **3 phần · 1.149 câu hỏi trắc nghiệm**.\n\n- **Phần 1**: 308 câu\n- **Phần 2**: 641 câu\n- **S200**: 200 câu\n\nHỗ trợ **Luyện tập**, **Thi thử**, lọc **khoảng câu**, **Kho đáp án**, tìm không dấu và giữ nguyên thứ tự cho **48 câu** có `lockOptions`.',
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
          '1.149 câu trắc nghiệm chia 3 phần (Phần 1: 308 câu · Phần 2: 641 câu · S200: 200 câu), giữ nguyên 48 câu khoá thứ tự phương án.',
        groupLabel: 'Ôn thi Giữa kỳ 1',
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
