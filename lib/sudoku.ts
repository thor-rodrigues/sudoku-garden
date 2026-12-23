export type Grid = number[];
export type Difficulty = "seedling" | "sprout" | "bud" | "bloom";
export const difficulties: Difficulty[] = ["seedling", "sprout", "bud", "bloom"];
export const difficultyNames: Record<Difficulty, string> = { seedling: "Seedling", sprout: "Sprout", bud: "Bud", bloom: "Bloom" };

const cells = [...Array(81).keys()];
const rows = [...Array(9).keys()].map((r) => cells.filter((i) => Math.floor(i / 9) === r));
const cols = [...Array(9).keys()].map((c) => cells.filter((i) => i % 9 === c));
const boxes = [...Array(9).keys()].map((b) =>
  cells.filter((i) => Math.floor(i / 27) === Math.floor(b / 3) && Math.floor((i % 9) / 3) === b % 3),
);
const units = [...rows, ...cols, ...boxes];
export const peers = cells.map((i) => [...new Set(units.filter((u) => u.includes(i)).flat())].filter((p) => p !== i));

const shuffle = <T>(xs: T[]) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function candidates(grid: Grid, i: number) {
  const used = new Set(peers[i].map((p) => grid[p]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => !used.has(d));
}

function search(grid: Grid, limit: number, random: boolean, found: Grid[]) {
  let best = -1;
  let options: number[] = [];
  for (const i of cells) {
    if (grid[i]) continue;
    const c = candidates(grid, i);
    if (best === -1 || c.length < options.length) [best, options] = [i, c];
    if (c.length === 0) return;
  }
  if (best === -1) {
    found.push([...grid]);
    return;
  }
  for (const d of random ? shuffle(options) : options) {
    grid[best] = d;
    search(grid, limit, random, found);
    if (found.length >= limit) break;
  }
  grid[best] = 0;
}

export function countSolutions(grid: Grid, limit = 2) {
  const found: Grid[] = [];
  search([...grid], limit, false, found);
  return found.length;
}

function solvesWithSingles(puzzle: Grid, hidden: boolean) {
  const g = [...puzzle];
  for (let progress = true; progress; ) {
    progress = false;
    for (const i of cells) {
      if (g[i]) continue;
      const c = candidates(g, i);
      if (c.length === 1) [g[i], progress] = [c[0], true];
    }
    if (progress || !hidden) continue;
    for (const unit of units) {
      for (let d = 1; d <= 9; d++) {
        if (unit.some((i) => g[i] === d)) continue;
        const spots = unit.filter((i) => !g[i] && candidates(g, i).includes(d));
        if (spots.length === 1) [g[spots[0]], progress] = [d, true];
      }
    }
  }
  return g.every(Boolean);
}

export const levels: Record<Difficulty, { givens: number; fits: (p: Grid) => boolean }> = {
  seedling: { givens: 38, fits: (p) => solvesWithSingles(p, false) },
  sprout: { givens: 32, fits: (p) => solvesWithSingles(p, true) },
  bud: { givens: 27, fits: (p) => solvesWithSingles(p, true) && !solvesWithSingles(p, false) },
  bloom: { givens: 24, fits: (p) => !solvesWithSingles(p, true) },
};

export function generate(difficulty: Difficulty) {
  const { givens, fits } = levels[difficulty];
  for (let attempt = 0; ; attempt++) {
    const found: Grid[] = [];
    search(Array(81).fill(0), 1, true, found);
    const solution = found[0];
    const puzzle = [...solution];
    let left = 81;
    for (const i of shuffle(cells)) {
      if (left <= givens) break;
      const kept = puzzle[i];
      puzzle[i] = 0;
      if (countSolutions(puzzle) === 1) left--;
      else puzzle[i] = kept;
    }
    // Without the attempt cap a level whose rule no dug grid meets would loop forever.
    if (fits(puzzle) || attempt >= 50) return { puzzle, solution };
  }
}
