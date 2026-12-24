import { expect, test } from "bun:test";
import { readBackup } from "./backup";
import { buy, decorations, flowers, toggle } from "./shop";
import { emptyProgress, totalWins } from "./stickers";

const rich = { ...emptyProgress, wins: { seedling: 0, sprout: 0, bud: 1, bloom: 110 } };

test("buying spends flowers but keeps the wins", () => {
  const p = buy(rich, "greenhouse");
  expect(flowers(p)).toBe(11);
  expect(totalWins(p)).toBe(111);
});

test("nothing is bought twice, on credit or off the list", () => {
  const p = buy(rich, "greenhouse");
  expect(buy(p, "greenhouse")).toBe(p);
  expect(buy(p, "pond")).toBe(p);
  expect(buy(p, "castle")).toBe(p);
});

test("decorations can be put away and brought back", () => {
  const away = toggle(buy(rich, "pond"), "pond");
  expect(away.hidden).toEqual(["pond"]);
  expect(toggle(away, "pond").hidden).toEqual([]);
});

test("decoration ids are unique", () => {
  expect(new Set(decorations.map((d) => d.id)).size).toBe(decorations.length);
});

test("a backup brings everything back", () => {
  const p = buy(rich, "pond");
  expect(readBackup(JSON.stringify(p))).toEqual(p);
});

test("a backup from before the shop still works", () => {
  const { wins, days, stickers } = rich;
  expect(readBackup(JSON.stringify({ wins, days, stickers }))).toEqual(rich);
});

test("other files are refused", () => {
  for (const text of ["", "hello", "null", "[]", "{}", '{"wins":{"bud":1}}', '{"wins":null}']) expect(readBackup(text)).toBeNull();
  expect(readBackup(JSON.stringify({ ...rich, runs: [{}] }))).toBeNull();
});
