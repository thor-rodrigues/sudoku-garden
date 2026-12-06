import { useMemo, useSyncExternalStore } from "react";
import type { Game } from "./game";
import type { Difficulty } from "./sudoku";

export type Saved = { game: Game; seconds: number };
export type Progress = { wins: Record<Difficulty, number> };

const noProgress: Progress = { wins: { seedling: 0, sprout: 0, bud: 0, bloom: 0 } };
const listeners = new Set<() => void>();

const raw = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: unknown) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {}
  listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

// Next.js can keep a visited screen alive, so screens must follow storage instead of reading it once.
function useStored<T>(key: string, fallback: T): T {
  const value = useSyncExternalStore(subscribe, () => raw(key), () => null);
  return useMemo(() => (value ? JSON.parse(value) : fallback), [value, fallback]);
}

export const save = (saved: Saved | null) => write("saved-game", saved);
export const useSaved = () => useStored<Saved | null>("saved-game", null);

export const useProgress = () => useStored("progress", noProgress);

export function recordWin(difficulty: Difficulty) {
  const progress: Progress = JSON.parse(raw("progress") ?? JSON.stringify(noProgress));
  progress.wins[difficulty]++;
  write("progress", progress);
}

export const flowers = (progress: Progress) => Object.values(progress.wins).reduce((a, b) => a + b, 0);
