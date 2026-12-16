import { CHAPTERS, getNextChapter } from '../data/chapters';

export interface ExerciseProgress {
  completed: boolean;
  score: number;
  hintsUsed: number;
  solutionViewed: boolean;
  attempts: number;
}

export interface ChapterProgress {
  unlocked: boolean;
  completed: boolean;
  exercises: Record<string, ExerciseProgress>;
}

export interface UserProgress {
  chapters: Record<string, ChapterProgress>;
  totalPoints: number;
  streak: number;
  bestStreak: number;
  totalExercises: number;
  correctExercises: number;
  lastPosition: { chapterId: string; exerciseId: string } | null;
  badges: string[];
  theme: 'dark' | 'light';
  lang: 'ca' | 'es';
}

const DEFAULT_PROGRESS: UserProgress = {
  chapters: {},
  totalPoints: 0,
  streak: 0,
  bestStreak: 0,
  totalExercises: 0,
  correctExercises: 0,
  lastPosition: null,
  badges: [],
  theme: 'light',
  lang: 'es',
};

const STORAGE_KEY = 'md_progress';

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(stored) as Partial<UserProgress>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent('progressupdate'));
  } catch {
    // localStorage might be full or disabled
  }
}

export function isChapterAccessible(chapterId: string): boolean {
  if (chapterId === 'ch1') return true;
  if (typeof window !== 'undefined' && localStorage.getItem('markdown_teacher_mode') === 'true') {
    return true;
  }
  const progress = getProgress();
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return false;
  // If the chapter itself is completed, it's accessible
  if (progress.chapters[chapterId]?.completed) return true;
  // Strictly sequential: the previous chapter MUST be completed
  const prevChapter = CHAPTERS.find((c) => c.number === ch.number - 1);
  if (!prevChapter) return false;
  return progress.chapters[prevChapter.id]?.completed === true;
}

export function getChapterProgress(chapterId: string): ChapterProgress {
  const progress = getProgress();
  const accessible = isChapterAccessible(chapterId);
  const chData = progress.chapters[chapterId];
  return (
    chData ?? {
      unlocked: accessible,
      completed: false,
      exercises: {},
    }
  );
}

export function getExerciseProgress(chapterId: string, exerciseId: string): ExerciseProgress {
  const chapterProg = getChapterProgress(chapterId);
  return (
    chapterProg.exercises[exerciseId] ?? {
      completed: false,
      score: 0,
      hintsUsed: 0,
      solutionViewed: false,
      attempts: 0,
    }
  );
}

export function completeExercise(
  chapterId: string,
  exerciseId: string,
  score: number,
  hintsUsed: number,
  solutionViewed: boolean
): void {
  const progress = getProgress();
  const accessible = isChapterAccessible(chapterId);

  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = {
      unlocked: accessible,
      completed: false,
      exercises: {},
    };
  }

  const prevExercise = progress.chapters[chapterId].exercises[exerciseId];
  const wasCompleted = prevExercise?.completed ?? false;

  progress.chapters[chapterId].exercises[exerciseId] = {
    completed: true,
    score: Math.max(score, prevExercise?.score ?? 0),
    hintsUsed,
    solutionViewed,
    attempts: prevExercise?.attempts ?? 1,
  };

  if (!wasCompleted) {
    progress.totalPoints += score;
    progress.streak++;
    if (progress.streak > progress.bestStreak) {
      progress.bestStreak = progress.streak;
    }
  }

  // Check if all exercises of this chapter are now completed
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  if (ch) {
    const completedExercisesCount = Object.values(progress.chapters[chapterId].exercises).filter(
      (e) => e.completed
    ).length;
    if (completedExercisesCount >= ch.exerciseCount) {
      progress.chapters[chapterId].completed = true;
      const nextCh = getNextChapter(chapterId);
      if (nextCh) {
        if (!progress.chapters[nextCh.id]) {
          progress.chapters[nextCh.id] = {
            unlocked: true,
            completed: false,
            exercises: {},
          };
        } else {
          progress.chapters[nextCh.id].unlocked = true;
        }
      }
    }
  }

  progress.lastPosition = { chapterId, exerciseId };

  saveProgress(progress);
  checkBadges(progress);
}

/**
 * Records one "check" of an exercise. Accuracy = correct checks / total checks;
 * a wrong answer resets the streak (a correct one no longer does).
 */
export function recordAttempt(chapterId: string, exerciseId: string, correct = false): void {
  const progress = getProgress();
  const accessible = isChapterAccessible(chapterId);

  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = { unlocked: accessible, completed: false, exercises: {} };
  }

  if (!progress.chapters[chapterId].exercises[exerciseId]) {
    progress.chapters[chapterId].exercises[exerciseId] = {
      completed: false,
      score: 0,
      hintsUsed: 0,
      solutionViewed: false,
      attempts: 0,
    };
  }

  progress.chapters[chapterId].exercises[exerciseId].attempts++;
  progress.totalExercises = (progress.totalExercises || 0) + 1;
  if (correct) {
    progress.correctExercises = (progress.correctExercises || 0) + 1;
  } else {
    progress.streak = 0;
  }

  saveProgress(progress);
}

export function unlockChapter(chapterId: string): void {
  const progress = getProgress();
  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = { unlocked: true, completed: false, exercises: {} };
  } else {
    progress.chapters[chapterId].unlocked = true;
  }
  saveProgress(progress);
}

export function markChapterComplete(chapterId: string): void {
  const progress = getProgress();
  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = { unlocked: true, completed: true, exercises: {} };
  } else {
    progress.chapters[chapterId].completed = true;
  }
  const nextCh = getNextChapter(chapterId);
  if (nextCh) {
    if (!progress.chapters[nextCh.id]) {
      progress.chapters[nextCh.id] = { unlocked: true, completed: false, exercises: {} };
    } else {
      progress.chapters[nextCh.id].unlocked = true;
    }
  }
  saveProgress(progress);
}

export function getOverallProgress(totalChapters: number): number {
  const progress = getProgress();
  const completedChapters = Object.values(progress.chapters).filter((c) => c.completed).length;
  return Math.round((completedChapters / totalChapters) * 100);
}

export function getAccuracy(): number {
  const progress = getProgress();
  if (progress.totalExercises === 0) return 0;
  return Math.round((progress.correctExercises / progress.totalExercises) * 100);
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  const progress = getProgress();
  const theme = progress.theme;
  const lang = progress.lang;
  const reset: UserProgress = { ...DEFAULT_PROGRESS, theme, lang };
  saveProgress(reset);
}

function checkBadges(progress: UserProgress): void {
  const badges = new Set(progress.badges);

  // First document
  if (progress.totalExercises >= 1) badges.add('first_doc');

  // Heading master - chapter 1 complete
  if (progress.chapters['ch1']?.completed) badges.add('heading_master');

  // List expert - chapter 3 complete
  if (progress.chapters['ch3']?.completed) badges.add('list_expert');

  // Table lord - chapter 9 complete
  if (progress.chapters['ch9']?.completed) badges.add('table_lord');

  // Ninja - 8 chapters complete
  const completedCount = Object.values(progress.chapters).filter((c) => c.completed).length;
  if (completedCount >= 8) badges.add('markdown_ninja');

  // Master - all 12 chapters
  if (completedCount >= 12) badges.add('markdown_master');

  progress.badges = Array.from(badges);
  saveProgress(progress);
}

export function setTheme(theme: 'dark' | 'light'): void {
  const progress = getProgress();
  progress.theme = theme;
  saveProgress(progress);
}

export function setLangPreference(lang: 'ca' | 'es'): void {
  const progress = getProgress();
  progress.lang = lang;
  saveProgress(progress);
}
