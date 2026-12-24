export type SpaceVisibility = 'public' | 'password' | 'private';

export type SpaceColor =
  | 'indigo'
  | 'emerald'
  | 'rose'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'teal'
  | 'orange';

export type ItemType = 'quiz' | 'lesson' | 'pdf' | 'html' | 'link';

export type QuestionType = 'single' | 'multiple' | 'true_false' | 'short_text';

export type QuizMode = 'practice' | 'review' | 'exam';

export type QuizModesAllowed = 'both' | 'practice' | 'exam';

export interface Space {
  id: string;
  slug: string;
  title: string;
  description: string;
  color: SpaceColor;
  icon: string;
  visibility: SpaceVisibility;
  /** SHA-256 hex hash of password when visibility === 'password' */
  passwordHash?: string;
  listed: boolean;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export interface QuizOption {
  id: string;
  md: string;
}

export interface QuizQuestion {
  id: string;
  n: number;
  type: QuestionType;
  stem: string;
  /** Present for single / multiple */
  options?: QuizOption[];
  /**
   * single: option id ("a")
   * multiple: array of option ids (["a","c"])
   * true_false: boolean
   * short_text: array of accepted answers
   */
  answer: string | string[] | boolean;
  explanation?: string;
  lockOptions?: boolean;
  tags?: string[];
  difficulty?: 1 | 2 | 3;
  source?: string;
  confidence?: 'high' | 'low';
  note?: string;
}

export interface QuizSection {
  id: string;
  key: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
}

export interface QuizSettings {
  modes: QuizModesAllowed;
  defaultTimeMinutes: number;
  showExplanationInExam: boolean;
  openBank: boolean;
}

export interface QuizData {
  sections: QuizSection[];
  settings: QuizSettings;
}

export interface LessonData {
  markdown: string;
  layout: 'flow' | 'paged';
  tags?: string[];
}

export interface FileMeta {
  fileId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  allowDownload: boolean;
  updatedAt: string;
}

export interface Item {
  id: string;
  spaceId: string;
  slug: string;
  type: ItemType;
  title: string;
  summary: string;
  groupLabel: string;
  order: number;
  status: 'draft' | 'published';
  quiz?: QuizData;
  lesson?: LessonData;
  file?: FileMeta;
  url?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VaultStore {
  version: 1;
  spaces: Space[];
  items: Item[];
}

export type UserAnswer = string | string[] | boolean | null;

export interface QuizAttempt {
  id: string;
  itemId: string;
  spaceId: string;
  mode: QuizMode;
  sectionKeys: string[];
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  durationSec: number;
  scorePercent: number;
  finishedAt: string;
  /** Question IDs answered wrong or skipped */
  wrongQuestionIds: string[];
}

export interface QuizSession {
  itemId: string;
  mode: QuizMode;
  sectionKeys: string[];
  questionIds: string[];
  /** Optional shuffled option id order per questionId */
  optionOrders: Record<string, string[]>;
  answers: Record<string, UserAnswer>;
  flagged: string[];
  currentIndex: number;
  startedAt: number;
  timeLimitSec: number;
  elapsedBeforePauseSec: number;
  revealedIds: string[];
}

export interface RecentEntry {
  spaceSlug: string;
  itemSlug: string;
  title: string;
  type: ItemType;
  spaceTitle: string;
  visitedAt: string;
}

export interface ProgressStore {
  version: 1;
  attempts: QuizAttempt[];
  /** itemId -> array of wrong question IDs */
  wrongBank: Record<string, string[]>;
  /** itemId -> active session */
  sessions: Record<string, QuizSession>;
  /** itemId -> last heading slug */
  readingPositions: Record<string, string>;
  recent: RecentEntry[];
  /** spaceId -> timestamp unlocked */
  unlockedSpaces: Record<string, number>;
}

export interface WorkspaceBackup {
  format: 'studyvault.backup';
  version: 1;
  exportedAt: string;
  vault: VaultStore;
  progress: ProgressStore;
}
