import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createEmptyProgress, createSeedVault } from '../data/seed';
import { deleteFileBlob } from '../lib/fileDb';
import { randomId, slugify } from '../lib/text';
import type {
  Item,
  ProgressStore,
  QuizAttempt,
  QuizData,
  QuizSession,
  RecentEntry,
  Space,
  VaultStore,
  WorkspaceBackup,
} from '../types/studyvault';

const VAULT_KEY = 'sv.store.v1';
const PROGRESS_KEY = 'sv.progress.v1';

const DEMO_SPACE_ID = 'space_starter';
const DEMO_SPACE_SLUG = 'mau-khoi-dau';
const DEMO_ITEM_IDS = new Set(['item_sample_quiz', 'item_sample_lesson', 'item_sample_link']);

function loadVault(): VaultStore {
  const seed = createSeedVault();
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as VaultStore;
    if (parsed && parsed.version === 1 && Array.isArray(parsed.spaces) && Array.isArray(parsed.items)) {
      const hadDemoSpace = parsed.spaces.some((s) => s.id === DEMO_SPACE_ID);
      const hadDemoItem = parsed.items.some((i) => DEMO_ITEM_IDS.has(i.id));
      const hasTrietSpace = parsed.spaces.some((s) => s.id === 'space_triet_gk1');
      const hasTrietItem = parsed.items.some((i) => i.id === 'item_triet_ngan_hang');
      const needsTrietLogo = parsed.spaces.some((s) => s.id === 'space_triet_gk1' && s.icon === '🏛️');
      const needsToanLogo = parsed.spaces.some((s) => s.id === 'space_toan_cc1' && s.icon === '📐');
      const needsTrietRename =
        parsed.spaces.some((s) => s.id === 'space_triet_gk1' && s.title.includes('Giữa kỳ 1')) ||
        parsed.items.some((i) => i.id === 'item_triet_ngan_hang' && i.groupLabel.includes('Giữa kỳ 1'));
      const existingTrietItem = parsed.items.find((i) => i.id === 'item_triet_ngan_hang');
      const existingTrietCount =
        existingTrietItem?.quiz?.sections.reduce((acc, s) => acc + s.questions.length, 0) ?? 0;
      const needsTrietDedup = existingTrietCount === 1149 || existingTrietCount === 1030;

      const needsToanCcMigration = localStorage.getItem('sv.migrated.toan_cc1') !== '1';
      if (
        !hadDemoSpace &&
        !hadDemoItem &&
        !needsTrietLogo &&
        !needsToanLogo &&
        !needsTrietRename &&
        !needsTrietDedup &&
        !needsToanCcMigration
      ) {
        return parsed;
      }

      const seedSpace = seed.spaces[0];
      const seedItem = seed.items[0];
      const spaces = parsed.spaces
        .filter((s) => s.id !== DEMO_SPACE_ID)
        .map((s) => {
          if (s.id === 'space_toan_cc1') {
            return {
              ...s,
              icon: s.icon === '📐' ? './toan-logo.jpg' : s.icon,
            };
          }
          if (s.id !== 'space_triet_gk1') return s;
          return {
            ...s,
            icon: s.icon === '🏛️' ? './triet-logo.jpg' : s.icon,
            title: s.title.replace(' · Giữa kỳ 1', ''),
            description: needsTrietDedup ? seedSpace.description : s.description.replace(' (Giữa kỳ 1)', ''),
          };
        });
      const items = parsed.items
        .filter((i) => i.spaceId !== DEMO_SPACE_ID && !DEMO_ITEM_IDS.has(i.id))
        .map((i) => {
          if (i.id !== 'item_triet_ngan_hang') return i;
          if (needsTrietDedup) return { ...seedItem, updatedAt: new Date().toISOString() };
          return { ...i, groupLabel: i.groupLabel.replace('Ôn thi Giữa kỳ 1', 'Ôn thi') };
        });

      if (!hasTrietSpace) {
        spaces.unshift(seedSpace);
      }
      if (!hasTrietItem) {
        items.unshift(seedItem);
      }
      if (needsToanCcMigration) {
        const toanSpace = seed.spaces.find((s) => s.id === 'space_toan_cc1');
        if (toanSpace && !spaces.some((s) => s.id === toanSpace.id)) {
          spaces.push(toanSpace);
        }
        const toanSeedItems = seed.items.filter((i) => i.spaceId === 'space_toan_cc1');
        for (const it of toanSeedItems) {
          if (!items.some((existing) => existing.id === it.id)) {
            items.push(it);
          }
        }
        try {
          localStorage.setItem('sv.migrated.toan_cc1', '1');
        } catch {
          // ignore
        }
      }
      return { version: 1, spaces, items };
    }
  } catch {
    // ignore corrupt storage and fall back to seed
  }
  return seed;
}

function loadProgress(): ProgressStore {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as ProgressStore;
    if (parsed && parsed.version === 1 && Array.isArray(parsed.attempts)) {
      const nextWrong = { ...(parsed.wrongBank ?? {}) };
      const nextSessions = { ...(parsed.sessions ?? {}) };
      const nextRead = { ...(parsed.readingPositions ?? {}) };
      for (const did of DEMO_ITEM_IDS) {
        delete nextWrong[did];
        delete nextSessions[did];
        delete nextRead[did];
      }
      return {
        ...createEmptyProgress(),
        ...parsed,
        attempts: parsed.attempts.filter((a) => a.spaceId !== DEMO_SPACE_ID && !DEMO_ITEM_IDS.has(a.itemId)),
        wrongBank: nextWrong,
        sessions: nextSessions,
        readingPositions: nextRead,
        recent: (parsed.recent ?? []).filter((r) => r.spaceSlug !== DEMO_SPACE_SLUG),
      };
    }
  } catch {
    // ignore
  }
  return createEmptyProgress();
}

export function ensureUniqueSlug(desired: string, existing: string[]): string {
  const base = slugify(desired);
  if (!existing.includes(base)) return base;
  let i = 2;
  while (existing.includes(`${base}-${i}`)) i += 1;
  return `${base}-${i}`;
}

interface VaultContextValue {
  vault: VaultStore;
  progress: ProgressStore;
  // Space actions
  createSpace: (input: Omit<Space, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { slug?: string }) => Space;
  updateSpace: (id: string, patch: Partial<Omit<Space, 'id' | 'createdAt'>>) => void;
  deleteSpace: (id: string) => Promise<void>;
  // Item actions
  createItem: (input: Omit<Item, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'order'> & { slug?: string; order?: number }) => Item;
  updateItem: (id: string, patch: Partial<Omit<Item, 'id' | 'spaceId' | 'createdAt'>>) => void;
  updateItemQuiz: (id: string, quiz: QuizData) => void;
  deleteItem: (id: string) => Promise<void>;
  // Progress actions
  recordAttempt: (attempt: Omit<QuizAttempt, 'id' | 'finishedAt'>) => QuizAttempt;
  saveSession: (session: QuizSession) => void;
  clearSession: (itemId: string) => void;
  clearWrongBank: (itemId?: string) => void;
  saveReadingPosition: (itemId: string, headingSlug: string) => void;
  pushRecent: (entry: Omit<RecentEntry, 'visitedAt'>) => void;
  unlockSpace: (spaceId: string) => void;
  isSpaceUnlocked: (space: Space) => boolean;
  // Backup & reset
  exportBackup: () => WorkspaceBackup;
  importBackup: (backup: WorkspaceBackup, mode: 'replace' | 'merge') => void;
  exportProgressOnly: () => string;
  importProgressOnly: (jsonText: string) => boolean;
  resetToSeed: () => void;
}

const VaultContext = createContext<VaultContextValue | null>(null);

export const VaultProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vault, setVault] = useState<VaultStore>(loadVault);
  const [progress, setProgress] = useState<ProgressStore>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(VAULT_KEY, JSON.stringify(vault));
    } catch {
      // storage quota exceeded
    }
  }, [vault]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // storage quota exceeded
    }
  }, [progress]);

  const createSpace = useCallback(
    (input: Omit<Space, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { slug?: string }): Space => {
      const now = new Date().toISOString();
      let created!: Space;
      setVault((prev) => {
        const slug = ensureUniqueSlug(
          input.slug?.trim() || input.title,
          prev.spaces.map((s) => s.slug)
        );
        created = {
          ...input,
          id: randomId('space'),
          slug,
          createdAt: now,
          updatedAt: now,
        };
        return { ...prev, spaces: [...prev.spaces, created] };
      });
      return created;
    },
    []
  );

  const updateSpace = useCallback((id: string, patch: Partial<Omit<Space, 'id' | 'createdAt'>>) => {
    setVault((prev) => ({
      ...prev,
      spaces: prev.spaces.map((s) => {
        if (s.id !== id) return s;
        const nextSlug =
          patch.slug !== undefined && patch.slug !== s.slug
            ? ensureUniqueSlug(
                patch.slug,
                prev.spaces.filter((x) => x.id !== id).map((x) => x.slug)
              )
            : s.slug;
        return {
          ...s,
          ...patch,
          slug: nextSlug,
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  }, []);

  const deleteSpace = useCallback(
    async (id: string) => {
      const itemsToRemove = vault.items.filter((it) => it.spaceId === id);
      for (const it of itemsToRemove) {
        if (it.file?.fileId) {
          await deleteFileBlob(it.file.fileId).catch(() => {});
        }
      }
      setVault((prev) => ({
        ...prev,
        spaces: prev.spaces.filter((s) => s.id !== id),
        items: prev.items.filter((it) => it.spaceId !== id),
      }));
      setProgress((prev) => {
        const removedIds = new Set(itemsToRemove.map((i) => i.id));
        const nextWrong = { ...prev.wrongBank };
        const nextSessions = { ...prev.sessions };
        const nextRead = { ...prev.readingPositions };
        for (const rid of removedIds) {
          delete nextWrong[rid];
          delete nextSessions[rid];
          delete nextRead[rid];
        }
        return {
          ...prev,
          attempts: prev.attempts.filter((a) => a.spaceId !== id),
          wrongBank: nextWrong,
          sessions: nextSessions,
          readingPositions: nextRead,
        };
      });
    },
    [vault.items]
  );

  const createItem = useCallback(
    (input: Omit<Item, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'order'> & { slug?: string; order?: number }): Item => {
      const now = new Date().toISOString();
      const id = randomId('item');
      const existingInSpace = vault.items.filter((i) => i.spaceId === input.spaceId);
      const slug = ensureUniqueSlug(
        input.slug?.trim() || input.title,
        existingInSpace.map((i) => i.slug)
      );
      const created: Item = {
        ...input,
        id,
        slug,
        order: input.order ?? existingInSpace.length,
        createdAt: now,
        updatedAt: now,
      };
      setVault((prev) => ({ ...prev, items: [...prev.items, created] }));
      return created;
    },
    [vault.items]
  );

  const updateItem = useCallback((id: string, patch: Partial<Omit<Item, 'id' | 'spaceId' | 'createdAt'>>) => {
    setVault((prev) => ({
      ...prev,
      items: prev.items.map((it) => {
        if (it.id !== id) return it;
        const nextSlug =
          patch.slug !== undefined && patch.slug !== it.slug
            ? ensureUniqueSlug(
                patch.slug,
                prev.items.filter((x) => x.spaceId === it.spaceId && x.id !== id).map((x) => x.slug)
              )
            : it.slug;
        return {
          ...it,
          ...patch,
          slug: nextSlug,
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  }, []);

  const updateItemQuiz = useCallback((id: string, quiz: QuizData) => {
    setVault((prev) => ({
      ...prev,
      items: prev.items.map((it) => (it.id === id ? { ...it, quiz, updatedAt: new Date().toISOString() } : it)),
    }));
  }, []);

  const deleteItem = useCallback(
    async (id: string) => {
      const target = vault.items.find((i) => i.id === id);
      if (target?.file?.fileId) {
        await deleteFileBlob(target.file.fileId).catch(() => {});
      }
      setVault((prev) => ({
        ...prev,
        items: prev.items.filter((i) => i.id !== id),
      }));
      setProgress((prev) => {
        const nextWrong = { ...prev.wrongBank };
        const nextSessions = { ...prev.sessions };
        const nextRead = { ...prev.readingPositions };
        delete nextWrong[id];
        delete nextSessions[id];
        delete nextRead[id];
        return {
          ...prev,
          attempts: prev.attempts.filter((a) => a.itemId !== id),
          wrongBank: nextWrong,
          sessions: nextSessions,
          readingPositions: nextRead,
          recent: prev.recent.filter((r) => !(target && r.itemSlug === target.slug)),
        };
      });
    },
    [vault.items]
  );

  const recordAttempt = useCallback((input: Omit<QuizAttempt, 'id' | 'finishedAt'>): QuizAttempt => {
    const attempt: QuizAttempt = {
      ...input,
      id: randomId('att'),
      finishedAt: new Date().toISOString(),
    };
    setProgress((prev) => {
      const nextWrong = new Set(prev.wrongBank[input.itemId] ?? []);
      // Keep wrong questions from latest attempt (and keep existing ones unless replaced by full retry)
      for (const qid of input.wrongQuestionIds) {
        nextWrong.add(qid);
      }
      const nextSessions = { ...prev.sessions };
      delete nextSessions[input.itemId];
      return {
        ...prev,
        attempts: [attempt, ...prev.attempts].slice(0, 200),
        wrongBank: {
          ...prev.wrongBank,
          [input.itemId]: [...nextWrong],
        },
        sessions: nextSessions,
      };
    });
    return attempt;
  }, []);

  const saveSession = useCallback((session: QuizSession) => {
    setProgress((prev) => ({
      ...prev,
      sessions: {
        ...prev.sessions,
        [session.itemId]: session,
      },
    }));
  }, []);

  const clearSession = useCallback((itemId: string) => {
    setProgress((prev) => {
      const nextSessions = { ...prev.sessions };
      delete nextSessions[itemId];
      return { ...prev, sessions: nextSessions };
    });
  }, []);

  const clearWrongBank = useCallback((itemId?: string) => {
    setProgress((prev) => {
      if (!itemId) return { ...prev, wrongBank: {} };
      const nextWrong = { ...prev.wrongBank };
      delete nextWrong[itemId];
      return { ...prev, wrongBank: nextWrong };
    });
  }, []);

  const saveReadingPosition = useCallback((itemId: string, headingSlug: string) => {
    setProgress((prev) => ({
      ...prev,
      readingPositions: {
        ...prev.readingPositions,
        [itemId]: headingSlug,
      },
    }));
  }, []);

  const pushRecent = useCallback((entry: Omit<RecentEntry, 'visitedAt'>) => {
    setProgress((prev) => {
      const filtered = prev.recent.filter(
        (r) => !(r.spaceSlug === entry.spaceSlug && r.itemSlug === entry.itemSlug)
      );
      return {
        ...prev,
        recent: [{ ...entry, visitedAt: new Date().toISOString() }, ...filtered].slice(0, 12),
      };
    });
  }, []);

  const unlockSpace = useCallback((spaceId: string) => {
    setProgress((prev) => ({
      ...prev,
      unlockedSpaces: {
        ...prev.unlockedSpaces,
        [spaceId]: Date.now(),
      },
    }));
  }, []);

  const isSpaceUnlocked = useCallback(
    (space: Space): boolean => {
      if (space.visibility !== 'password') return true;
      const unlockedAt = progress.unlockedSpaces[space.id];
      if (!unlockedAt) return false;
      const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
      return Date.now() - unlockedAt < thirtyDaysMs;
    },
    [progress.unlockedSpaces]
  );

  const exportBackup = useCallback((): WorkspaceBackup => {
    return {
      format: 'studyvault.backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      vault,
      progress,
    };
  }, [vault, progress]);

  const importBackup = useCallback((backup: WorkspaceBackup, mode: 'replace' | 'merge') => {
    if (mode === 'replace') {
      setVault(backup.vault);
      setProgress(backup.progress);
      return;
    }
    setVault((prev) => {
      const spaceIds = new Set(prev.spaces.map((s) => s.id));
      const itemIds = new Set(prev.items.map((i) => i.id));
      const mergedSpaces = [...prev.spaces, ...backup.vault.spaces.filter((s) => !spaceIds.has(s.id))];
      const mergedItems = [...prev.items, ...backup.vault.items.filter((i) => !itemIds.has(i.id))];
      return { version: 1, spaces: mergedSpaces, items: mergedItems };
    });
    setProgress((prev) => {
      const attIds = new Set(prev.attempts.map((a) => a.id));
      return {
        ...prev,
        attempts: [...prev.attempts, ...backup.progress.attempts.filter((a) => !attIds.has(a.id))].slice(0, 200),
        wrongBank: { ...backup.progress.wrongBank, ...prev.wrongBank },
      };
    });
  }, []);

  const exportProgressOnly = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressOnly = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as ProgressStore;
      if (parsed && parsed.version === 1 && Array.isArray(parsed.attempts)) {
        setProgress({ ...createEmptyProgress(), ...parsed });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const resetToSeed = useCallback(() => {
    setVault(createSeedVault());
    setProgress(createEmptyProgress());
  }, []);

  const value = useMemo<VaultContextValue>(
    () => ({
      vault,
      progress,
      createSpace,
      updateSpace,
      deleteSpace,
      createItem,
      updateItem,
      updateItemQuiz,
      deleteItem,
      recordAttempt,
      saveSession,
      clearSession,
      clearWrongBank,
      saveReadingPosition,
      pushRecent,
      unlockSpace,
      isSpaceUnlocked,
      exportBackup,
      importBackup,
      exportProgressOnly,
      importProgressOnly,
      resetToSeed,
    }),
    [
      vault,
      progress,
      createSpace,
      updateSpace,
      deleteSpace,
      createItem,
      updateItem,
      updateItemQuiz,
      deleteItem,
      recordAttempt,
      saveSession,
      clearSession,
      clearWrongBank,
      saveReadingPosition,
      pushRecent,
      unlockSpace,
      isSpaceUnlocked,
      exportBackup,
      importBackup,
      exportProgressOnly,
      importProgressOnly,
      resetToSeed,
    ]
  );

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>;
};

export function useVaultStore(): VaultContextValue {
  const ctx = useContext(VaultContext);
  if (!ctx) throw new Error('useVaultStore must be used inside VaultProvider');
  return ctx;
}
