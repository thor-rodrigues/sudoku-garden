import { useMemo, useSyncExternalStore } from "react";
import type { Game } from "./game";
import { messages, pickLanguage, type Language } from "./messages";
import { applyWin, emptyProgress, totalWins, type Progress, type Win } from "./stickers";

export type Saved = { game: Game; seconds: number };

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
function useStored(key: string) {
  return useSyncExternalStore(subscribe, () => raw(key), () => null);
}

// Progress saved by older versions lacks the newer fields; those players have played at least the puzzles they won.
function parseProgress(value: string | null): Progress {
  const progress: Progress = { ...emptyProgress, ...JSON.parse(value ?? "{}") };
  return { ...progress, played: Math.max(progress.played, totalWins(progress)) };
}

export const save = (saved: Saved | null) => write("saved-game", saved);

export const setLanguage = (language: Language) => write("language", language);

export function useLanguage(): Language {
  const value = useStored("language");
  return value ? JSON.parse(value) : pickLanguage(navigator.languages);
}

export const useMessages = () => messages[useLanguage()];

export function useSaved(): Saved | null {
  const value = useStored("saved-game");
  return useMemo(() => {
    const saved: Saved | null = value ? JSON.parse(value) : null;
    // Games saved while notes existed kept {values, notes} in history; undo now expects plain grids.
    if (saved) saved.game.history = saved.game.history.map((h: unknown) => (Array.isArray(h) ? h : (h as { values: number[] }).values));
    return saved;
  }, [value]);
}

export function useProgress() {
  const value = useStored("progress");
  return useMemo(() => parseProgress(value), [value]);
}

export function recordWin(win: Win) {
  const { progress, earned } = applyWin(parseProgress(raw("progress")), win);
  write("progress", progress);
  return earned;
}

export function recordPlay() {
  const progress = parseProgress(raw("progress"));
  write("progress", { ...progress, played: progress.played + 1 });
}
