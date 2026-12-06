import { expect, test } from "bun:test";
import { erase, hasNote, hint, isOver, isSolved, isWrong, newGame, place, remaining, squaresLeft, toggleNote, undo, type Game } from "./game";
import { peers } from "./sudoku";

const game = newGame("seedling");
const empty = game.puzzle.indexOf(0);
const given = game.puzzle.findIndex(Boolean);
const right = game.solution[empty];
const wrong = (right % 9) + 1;

test("a correct digit fills the cell without a mistake", () => {
  const g = place(game, empty, right);
  expect(g.values[empty]).toBe(right);
  expect(g.mistakes).toBe(0);
  expect(isWrong(g, empty)).toBe(false);
  expect(squaresLeft(g)).toBe(squaresLeft(game) - 1);
});

test("a wrong digit stays and costs a mistake", () => {
  const g = place(game, empty, wrong);
  expect(isWrong(g, empty)).toBe(true);
  expect(g.mistakes).toBe(1);
  expect(remaining(g, wrong)).toBe(remaining(game, wrong));
});

test("given cells cannot change", () => {
  expect(place(game, given, wrong)).toBe(game);
  expect(erase(game, given)).toBe(game);
  expect(toggleNote(game, given, 1)).toBe(game);
});

test("notes toggle, and a correct digit clears that note from its peers", () => {
  const peer = peers[empty].find((p) => !game.puzzle[p])!;
  let g = toggleNote(game, peer, right);
  expect(hasNote(g, peer, right)).toBe(true);
  expect(g.usedNotes).toBe(true);
  g = place(g, empty, right);
  expect(hasNote(g, peer, right)).toBe(false);
  expect(hasNote(toggleNote(toggleNote(game, peer, 4), peer, 4), peer, 4)).toBe(false);
});

test("erase clears the cell, undo steps back but keeps mistakes", () => {
  const g = place(game, empty, wrong);
  expect(erase(g, empty).values[empty]).toBe(0);
  const back = undo(g);
  expect(back.values[empty]).toBe(0);
  expect(back.mistakes).toBe(1);
  expect(undo(game)).toBe(game);
});

test("hint fills the right digit and counts the hint", () => {
  const g = hint(place(game, empty, wrong), empty);
  expect(g.values[empty]).toBe(right);
  expect(g.hints).toBe(1);
});

test("three mistakes end the game", () => {
  const wrongs = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== right).slice(0, 3);
  const g = wrongs.reduce((acc: Game, d) => place(acc, empty, d), game);
  expect(g.mistakes).toBe(3);
  expect(isOver(g)).toBe(true);
  expect(place(g, empty, right)).toBe(g);
});

test("filling every cell solves the puzzle", () => {
  const g = game.solution.reduce((acc, d, i) => place(acc, i, d), game);
  expect(isSolved(g)).toBe(true);
  expect(squaresLeft(g)).toBe(0);
  expect(remaining(g, 5)).toBe(0);
});
