import type { Messages, StickerId } from "./messages";
import { difficulties, type Difficulty } from "./sudoku";

export type Progress = {
  wins: Record<Difficulty, number>;
  days: Record<string, number>;
  stickers: Record<string, string>;
  played: number;
  runs: Run[];
};

export type Run = { difficulty: Difficulty; seconds: number; mistakes: number };
export type Win = Run & { at: Date };

export const emptyProgress: Progress = { wins: { seedling: 0, sprout: 0, bud: 0, bloom: 0 }, days: {}, stickers: {}, played: 0, runs: [] };

export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function streak(days: Record<string, number>, from: Date) {
  const d = new Date(from);
  let n = 0;
  while (days[dayKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function currentStreak(days: Record<string, number>, now: Date) {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  return streak(days, days[dayKey(now)] ? now : yesterday);
}

export const longestStreak = (days: Record<string, number>) =>
  Math.max(0, ...Object.keys(days).map((day) => streak(days, new Date(`${day}T12:00`))));

export const totalWins = (p: Progress) => difficulties.reduce((n, d) => n + p.wins[d], 0);

type Sticker = {
  id: StickerId;
  earns: (p: Progress, w: Win) => boolean;
  progress?: (p: Progress, now: Date, t: Messages) => string | null;
};

export const stickers: Sticker[] = [
  { id: "with-love", earns: () => true },
  { id: "first-sprout", earns: () => true },
  {
    id: "busy-bee",
    earns: (p, w) => p.days[dayKey(w.at)] >= 3,
    progress: (p, now, t) => t.hints.today(p.days[dayKey(now)] ?? 0, 3),
  },
  { id: "ladybug-luck", earns: (_, w) => w.mistakes === 0 },
  { id: "slow-and-steady", earns: (_, w) => w.seconds >= 30 * 60 },
  {
    id: "daily-watering",
    earns: (p, w) => streak(p.days, w.at) >= 3,
    progress: (p, now, t) => t.hints.streak(currentStreak(p.days, now), 3),
  },
  {
    id: "sunflower",
    earns: (p, w) => streak(p.days, w.at) >= 7,
    progress: (p, now, t) => t.hints.streak(currentStreak(p.days, now), 7),
  },
  {
    id: "rainbow",
    earns: (p) => difficulties.every((d) => p.wins[d] > 0),
    progress: (p, _, t) => t.hints.levels(difficulties.filter((d) => p.wins[d] > 0).length, 4),
  },
  {
    id: "mushroom",
    earns: (_, w) => w.difficulty === "bloom",
    progress: (p, _, t) => (p.wins.bud ? null : t.hints.bloom),
  },
  { id: "early-bird", earns: (_, w) => w.at.getHours() >= 4 && w.at.getHours() < 8 },
  { id: "night-owl", earns: (_, w) => w.at.getHours() < 4 },
  {
    id: "happy-cow",
    earns: (p) => totalWins(p) >= 10,
    progress: (p, _, t) => t.hints.puzzles(totalWins(p), 10),
  },
  { id: "bunny-hop", earns: (_, w) => w.seconds < 5 * 60 },
  { id: "cozy-cat", earns: (_, w) => w.at.getDay() % 6 === 0 },
];

export function applyWin(before: Progress, win: Win) {
  const key = dayKey(win.at);
  const { difficulty, seconds, mistakes } = win;
  const progress: Progress = {
    ...before,
    wins: { ...before.wins, [win.difficulty]: before.wins[win.difficulty] + 1 },
    days: { ...before.days, [key]: (before.days[key] ?? 0) + 1 },
    stickers: { ...before.stickers },
    runs: [...before.runs, { difficulty, seconds, mistakes }],
  };
  const earned = stickers.filter((s) => !progress.stickers[s.id] && s.earns(progress, win)).map((s) => s.id);
  for (const id of earned) progress.stickers[id] = key;
  return { progress, earned };
}
