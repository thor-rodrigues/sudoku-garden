import { generate, type Difficulty, type Grid } from "./sudoku";

export const MAX_MISTAKES = 3;

export type Game = {
  difficulty: Difficulty;
  puzzle: Grid;
  solution: Grid;
  values: Grid;
  mistakes: number;
  history: Grid[];
  counted?: boolean;
};

export function newGame(difficulty: Difficulty): Game {
  const { puzzle, solution } = generate(difficulty);
  return {
    difficulty,
    puzzle,
    solution,
    values: [...puzzle],
    mistakes: 0,
    history: [],
  };
}

const editable = (game: Game, cell: number) => !game.puzzle[cell] && !isOver(game);

const snapshot = (game: Game) => [...game.history, game.values];

export function place(game: Game, cell: number, digit: number): Game {
  if (!editable(game, cell) || game.values[cell] === digit) return game;
  const values = [...game.values];
  values[cell] = digit;
  return {
    ...game,
    values,
    mistakes: game.mistakes + (digit === game.solution[cell] ? 0 : 1),
    history: snapshot(game),
  };
}

export function erase(game: Game, cell: number): Game {
  if (!editable(game, cell) || !game.values[cell]) return game;
  const values = [...game.values];
  values[cell] = 0;
  return { ...game, values, history: snapshot(game) };
}

export function undo(game: Game): Game {
  const values = game.history.at(-1);
  if (!values) return game;
  return { ...game, values, history: game.history.slice(0, -1) };
}

// Also cleans the history, so undo never brings a cleared mistake back.
export function clearMistakes(game: Game): Game {
  const grids = [...game.history, game.values].map((grid) => grid.map((v, i) => (v === game.solution[i] ? v : 0)));
  const values = grids[grids.length - 1];
  const history = grids.slice(0, -1).filter((grid, k) => grid.some((v, i) => v !== grids[k + 1][i]));
  return { ...game, values, history };
}

export const isWrong = (game: Game, cell: number) => game.values[cell] !== 0 && game.values[cell] !== game.solution[cell];

export const isSolved = (game: Game) => game.values.every((v, i) => v === game.solution[i]);

export const isOver = (game: Game) => game.mistakes >= MAX_MISTAKES || isSolved(game);

export const squaresLeft = (game: Game) => game.values.filter((v, i) => v !== game.solution[i]).length;

export const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

export function remaining(game: Game, digit: number) {
  return 9 - game.values.filter((v, i) => v === digit && v === game.solution[i]).length;
}
