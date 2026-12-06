import { describe, expect, test } from "bun:test";
import { countSolutions, generate, levels, peers, type Difficulty } from "./sudoku";

const difficulties: Difficulty[] = ["seedling", "sprout", "bud", "bloom"];

describe("generate", () => {
  for (const difficulty of difficulties) {
    test(difficulty, () => {
      for (let k = 0; k < 5; k++) {
        const { puzzle, solution } = generate(difficulty);
        expect(countSolutions(puzzle)).toBe(1);
        expect(puzzle.every((v, i) => v === 0 || v === solution[i])).toBe(true);
        expect(solution.every((v, i) => peers[i].every((p) => solution[p] !== v))).toBe(true);
        expect(levels[difficulty].fits(puzzle)).toBe(true);
      }
    });
  }

  test("harder levels give fewer numbers", () => {
    const givens = difficulties.map((d) => generate(d).puzzle.filter(Boolean).length);
    expect(givens).toEqual([...givens].sort((a, b) => b - a));
  });
});
