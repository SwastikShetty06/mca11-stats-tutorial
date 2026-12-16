import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark';

export interface QuizAttempt {
  moduleId: string;
  dateISO: string;
  score: number;
  total: number;
  weakTopicIds: string[];
  mode: 'quiz' | 'exam';
}

export interface PracticeRecord {
  problemId: string;
  correct: boolean;
  hintsUsed: number;
  attempts: number;
  lastAttemptISO: string;
}

interface ProgressState {
  theme: ThemeMode;
  completedTopics: string[];
  bookmarks: string[];
  lastVisitedTopic: { moduleId: string; topicId: string; title: string } | null;
  quizScores: QuizAttempt[];
  practiceRecords: Record<string, PracticeRecord>;
  streakDays: number;
  lastActiveDate: string | null;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  toggleCompleteTopic: (topicId: string) => void;
  toggleBookmark: (topicId: string) => void;
  setLastVisitedTopic: (moduleId: string, topicId: string, title: string) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  recordPracticeAttempt: (problemId: string, correct: boolean, hintsUsed: number) => void;
  importState: (jsonStr: string) => boolean;
  resetProgress: () => void;
}

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeNextStreak(lastDate: string | null, currentStreak: number): { streakDays: number; lastActiveDate: string } {
  const today = todayDateString();
  if (!lastDate) return { streakDays: 1, lastActiveDate: today };
  if (lastDate === today) return { streakDays: Math.max(1, currentStreak), lastActiveDate: today };
  const prev = new Date(lastDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return { streakDays: currentStreak + 1, lastActiveDate: today };
  return { streakDays: 1, lastActiveDate: today };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),
      completedTopics: [],
      bookmarks: [],
      lastVisitedTopic: null,
      quizScores: [],
      practiceRecords: {},
      streakDays: 0,
      lastActiveDate: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),

      toggleCompleteTopic: (topicId) =>
        set((s) => {
          const exists = s.completedTopics.includes(topicId);
          const completedTopics = exists
            ? s.completedTopics.filter((id) => id !== topicId)
            : [...s.completedTopics, topicId];
          const streak = computeNextStreak(s.lastActiveDate, s.streakDays);
          return { completedTopics, ...streak };
        }),

      toggleBookmark: (topicId) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(topicId)
            ? s.bookmarks.filter((id) => id !== topicId)
            : [...s.bookmarks, topicId],
        })),

      setLastVisitedTopic: (moduleId, topicId, title) =>
        set((s) => {
          const streak = computeNextStreak(s.lastActiveDate, s.streakDays);
          return {
            lastVisitedTopic: { moduleId, topicId, title },
            ...streak,
          };
        }),

      recordQuizAttempt: (attempt) =>
        set((s) => {
          const streak = computeNextStreak(s.lastActiveDate, s.streakDays);
          return {
            quizScores: [...s.quizScores, attempt],
            ...streak,
          };
        }),

      recordPracticeAttempt: (problemId, correct, hintsUsed) =>
        set((s) => {
          const prev = s.practiceRecords[problemId];
          const streak = computeNextStreak(s.lastActiveDate, s.streakDays);
          return {
            practiceRecords: {
              ...s.practiceRecords,
              [problemId]: {
                problemId,
                correct: prev?.correct || correct,
                hintsUsed: Math.max(prev?.hintsUsed ?? 0, hintsUsed),
                attempts: (prev?.attempts ?? 0) + 1,
                lastAttemptISO: new Date().toISOString(),
              },
            },
            ...streak,
          };
        }),

      importState: (jsonStr) => {
        try {
          const parsed = JSON.parse(jsonStr);
          if (!parsed || typeof parsed !== 'object') return false;
          set({
            completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : get().completedTopics,
            bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : get().bookmarks,
            quizScores: Array.isArray(parsed.quizScores) ? parsed.quizScores : get().quizScores,
            practiceRecords: parsed.practiceRecords && typeof parsed.practiceRecords === 'object' ? parsed.practiceRecords : get().practiceRecords,
            streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : get().streakDays,
            lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : get().lastActiveDate,
          });
          return true;
        } catch {
          return false;
        }
      },

      resetProgress: () =>
        set({
          completedTopics: [],
          bookmarks: [],
          lastVisitedTopic: null,
          quizScores: [],
          practiceRecords: {},
          streakDays: 0,
          lastActiveDate: null,
        }),
    }),
    {
      name: 'mca11-progress-v1',
    }
  )
);
