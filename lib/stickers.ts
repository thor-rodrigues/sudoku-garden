import { difficulties, type Difficulty } from "./sudoku";

export type Progress = {
  wins: Record<Difficulty, number>;
  days: Record<string, number>;
  stickers: Record<string, string>;
  played: number;
  runs: Run[];
  bought: Record<string, number>;
  hidden: string[];
};

export type Run = { difficulty: Difficulty; seconds: number; mistakes: number };
export type Win = Run & { at: Date };

export const emptyProgress: Progress = { wins: { seedling: 0, sprout: 0, bud: 0, bloom: 0 }, days: {}, stickers: {}, played: 0, runs: [], bought: {}, hidden: [] };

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
  id: string;
  name: string;
  how: string;
  earns: (p: Progress, w: Win) => boolean;
  progress?: (p: Progress, now: Date) => string | null;
};

export const stickers: Sticker[] = [
  { id: "with-love", name: "With love", how: "Solve your first puzzle", earns: () => true },
  { id: "first-sprout", name: "First sprout", how: "Solve your first puzzle", earns: () => true },
  {
    id: "busy-bee",
    name: "Busy bee",
    how: "Solve 3 puzzles in one day",
    earns: (p, w) => p.days[dayKey(w.at)] >= 3,
    progress: (p, now) => `${p.days[dayKey(now)] ?? 0} of 3 today`,
  },
  { id: "ladybug-luck", name: "Ladybug luck", how: "Solve a puzzle without a mistake", earns: (_, w) => w.mistakes === 0 },
  { id: "slow-and-steady", name: "Tea break", how: "Keep going past 30 minutes", earns: (_, w) => w.seconds >= 30 * 60 },
  {
    id: "daily-watering",
    name: "Daily watering",
    how: "Solve puzzles 3 days in a row",
    earns: (p, w) => streak(p.days, w.at) >= 3,
    progress: (p, now) => `${currentStreak(p.days, now)} of 3 days so far`,
  },
  {
    id: "sunflower",
    name: "Sunflower",
    how: "Solve puzzles 7 days in a row",
    earns: (p, w) => streak(p.days, w.at) >= 7,
    progress: (p, now) => `${currentStreak(p.days, now)} of 7 days so far`,
  },
  {
    id: "rainbow",
    name: "Rainbow",
    how: "Solve a puzzle at every level",
    earns: (p) => difficulties.every((d) => p.wins[d] > 0),
    progress: (p) => `${difficulties.filter((d) => p.wins[d] > 0).length} of 4 levels`,
  },
  {
    id: "mushroom",
    name: "Mushroom",
    how: "Solve a Bloom puzzle",
    earns: (_, w) => w.difficulty === "bloom",
    progress: (p) => (p.wins.bud ? null : "Bloom unlocks after a Bud win"),
  },
  { id: "early-bird", name: "Early bird", how: "Solve a puzzle between 4 and 8 am", earns: (_, w) => w.at.getHours() >= 4 && w.at.getHours() < 8 },
  { id: "night-owl", name: "Night owl", how: "Solve a puzzle after midnight", earns: (_, w) => w.at.getHours() < 4 },
  {
    id: "happy-cow",
    name: "Happy cow",
    how: "Solve 10 puzzles",
    earns: (p) => totalWins(p) >= 10,
    progress: (p) => `${totalWins(p)} of 10 puzzles`,
  },
  { id: "bunny-hop", name: "Bunny hop", how: "Solve a puzzle in under 5 minutes", earns: (_, w) => w.seconds < 5 * 60 },
  { id: "cozy-cat", name: "Cozy cat", how: "Solve a puzzle on a weekend", earns: (_, w) => w.at.getDay() % 6 === 0 },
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
