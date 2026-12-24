import { expect, test } from "bun:test";
import { messages } from "./messages";
import { applyWin, currentStreak, emptyProgress, longestStreak, stickers, type Win } from "./stickers";

const at = (day: number, hour = 14) => new Date(2026, 11, day, hour);
const win = (over: Partial<Win> = {}): Win => ({ difficulty: "seedling", at: at(10), seconds: 300, mistakes: 1, ...over });

test("a messy first win earns the love note and the first sprout", () => {
  const { progress, earned } = applyWin(emptyProgress, win());
  expect(earned).toEqual(["with-love", "first-sprout"]);
  expect(progress.wins.seedling).toBe(1);
  expect(progress.stickers["first-sprout"]).toBe("2026-12-10");
});

test("a clean win earns the ladybug", () => {
  const { earned } = applyWin(emptyProgress, win({ mistakes: 0 }));
  expect(earned).toEqual(["with-love", "first-sprout", "ladybug-luck"]);
});

test("stickers are earned once", () => {
  const first = applyWin(emptyProgress, win()).progress;
  expect(applyWin(first, win()).earned).toEqual([]);
});

test("three wins in a day earn the busy bee", () => {
  let p = emptyProgress;
  for (let i = 0; i < 2; i++) p = applyWin(p, win()).progress;
  expect(applyWin(p, win()).earned).toEqual(["busy-bee"]);
});

test("streaks earn daily watering at 3 days and the sunflower at 7", () => {
  let p = emptyProgress;
  const earnedOn: Record<number, string[]> = {};
  for (let day = 1; day <= 7; day++) {
    const r = applyWin(p, win({ at: at(day) }));
    p = r.progress;
    earnedOn[day] = r.earned;
  }
  expect(earnedOn[3]).toContain("daily-watering");
  expect(earnedOn[7]).toContain("sunflower");
  expect(earnedOn[6]).not.toContain("sunflower");
});

test("a gap resets the streak", () => {
  let p = emptyProgress;
  for (const day of [1, 2, 4]) p = applyWin(p, win({ at: at(day) })).progress;
  expect(p.stickers["daily-watering"]).toBeUndefined();
  expect(stickers.find((s) => s.id === "daily-watering")!.progress!(p, at(4), messages.en)).toBe("1 of 3 days so far");
});

test("time, level and clock stickers", () => {
  expect(applyWin(emptyProgress, win({ seconds: 1800 })).earned).toContain("slow-and-steady");
  expect(applyWin(emptyProgress, win({ difficulty: "bloom" })).earned).toContain("mushroom");
  expect(applyWin(emptyProgress, win({ at: at(10, 6) })).earned).toContain("early-bird");
  expect(applyWin(emptyProgress, win({ at: at(10, 1) })).earned).toContain("night-owl");
  let p = emptyProgress;
  for (const difficulty of ["seedling", "sprout", "bud"] as const) p = applyWin(p, win({ difficulty })).progress;
  expect(applyWin(p, win({ difficulty: "bloom" })).earned).toContain("rainbow");
});

test("the tenth win across levels earns the happy cow", () => {
  const p = { ...emptyProgress, wins: { seedling: 5, sprout: 3, bud: 1, bloom: 0 } };
  expect(applyWin(p, win({ difficulty: "sprout", at: at(10, 3) })).earned).toContain("happy-cow");
  expect(applyWin({ ...p, wins: { ...p.wins, bud: 0 } }, win()).earned).not.toContain("happy-cow");
});

test("a quick win earns the bunny and a weekend win earns the cat", () => {
  expect(applyWin(emptyProgress, win({ seconds: 299 })).earned).toContain("bunny-hop");
  expect(applyWin(emptyProgress, win({ at: at(12) })).earned).toContain("cozy-cat");
  expect(applyWin(emptyProgress, win()).earned).not.toContain("cozy-cat");
});

test("each win keeps its level, time and mistakes", () => {
  const p = applyWin({ ...emptyProgress, played: 4 }, win({ seconds: 200 })).progress;
  expect(p.runs).toEqual([{ difficulty: "seedling", seconds: 200, mistakes: 1 }]);
  expect(p.played).toBe(4);
});

test("the longest streak outlives a gap", () => {
  let p = emptyProgress;
  for (const day of [1, 2, 3, 6]) p = applyWin(p, win({ at: at(day) })).progress;
  expect(longestStreak(p.days)).toBe(3);
  expect(currentStreak(p.days, at(6))).toBe(1);
  expect(longestStreak({})).toBe(0);
});
