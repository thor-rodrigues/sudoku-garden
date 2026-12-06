import { generate, peers, type Difficulty, type Grid } from "./sudoku";

export const MAX_MISTAKES = 3;

export type Game = {
  difficulty: Difficulty;
  puzzle: Grid;
  solution: Grid;
  values: Grid;
  notes: number[];
  mistakes: number;
  hints: number;
  usedNotes: boolean;
  history: { values: Grid; notes: number[] }[];
};

export function newGame(difficulty: Difficulty): Game {
  const { puzzle, solution } = generate(difficulty);
  return {
    difficulty,
    puzzle,
    solution,
    values: [...puzzle],
    notes: Array(81).fill(0),
    mistakes: 0,
    hints: 0,
    usedNotes: false,
    history: [],
  };
}

const editable = (game: Game, cell: number) => !game.puzzle[cell] && !isOver(game);

const snapshot = (game: Game) => [...game.history, { values: game.values, notes: game.notes }];

export function place(game: Game, cell: number, digit: number): Game {
  if (!editable(game, cell) || game.values[cell] === digit) return game;
  const values = [...game.values];
  values[cell] = digit;
  const notes = [...game.notes];
  notes[cell] = 0;
  if (digit === game.solution[cell]) for (const p of peers[cell]) notes[p] &= ~(1 << digit);
  return {
    ...game,
    values,
    notes,
    mistakes: game.mistakes + (digit === game.solution[cell] ? 0 : 1),
    history: snapshot(game),
  };
}

export function erase(game: Game, cell: number): Game {
  if (!editable(game, cell) || (!game.values[cell] && !game.notes[cell])) return game;
  const values = [...game.values];
  const notes = [...game.notes];
  values[cell] = 0;
  notes[cell] = 0;
  return { ...game, values, notes, history: snapshot(game) };
}

export function toggleNote(game: Game, cell: number, digit: number): Game {
  if (!editable(game, cell) || game.values[cell]) return game;
  const notes = [...game.notes];
  notes[cell] ^= 1 << digit;
  return { ...game, notes, usedNotes: true, history: snapshot(game) };
}

export function hint(game: Game, cell: number): Game {
  if (!editable(game, cell) || game.values[cell] === game.solution[cell]) return game;
  const solved = place(game, cell, game.solution[cell]);
  return { ...solved, hints: game.hints + 1 };
}

export function undo(game: Game): Game {
  const last = game.history.at(-1);
  if (!last) return game;
  return { ...game, ...last, history: game.history.slice(0, -1) };
}

export const hasNote = (game: Game, cell: number, digit: number) => (game.notes[cell] & (1 << digit)) !== 0;

export const isWrong = (game: Game, cell: number) => game.values[cell] !== 0 && game.values[cell] !== game.solution[cell];

export const isSolved = (game: Game) => game.values.every((v, i) => v === game.solution[i]);

export const isOver = (game: Game) => game.mistakes >= MAX_MISTAKES || isSolved(game);

export const squaresLeft = (game: Game) => game.values.filter((v, i) => v !== game.solution[i]).length;

export const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

export function remaining(game: Game, digit: number) {
  return 9 - game.values.filter((v, i) => v === digit && v === game.solution[i]).length;
}
