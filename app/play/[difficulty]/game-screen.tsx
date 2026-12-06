"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress";
import { Toggle } from "@ui-sdk/react/toggle";
import {
  MAX_MISTAKES,
  clock,
  erase,
  hasNote,
  hint,
  isOver,
  isSolved,
  isWrong,
  newGame,
  place,
  remaining,
  squaresLeft,
  toggleNote,
  undo,
  type Game as GameState,
} from "@/lib/game";
import { recordWin, save, useSaved, type Saved } from "@/lib/store";
import { difficultyNames, type Difficulty } from "@/lib/sudoku";
import StickerArt from "../../sticker-art";

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const box = (i: number) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3);

export default function GameScreen() {
  const { difficulty } = useParams<{ difficulty: Difficulty }>();
  const saved = useSaved();
  // Not notFound(): this also runs while navigating away, and Next's 404 styles would stay behind.
  if (!(difficulty in difficultyNames)) return null;
  const mine = saved?.game.difficulty === difficulty ? saved : null;
  // Keyed by the saved puzzle so a screen Next kept alive restarts when another game is planted.
  return <Game key={mine ? mine.game.puzzle.join("") : "new"} difficulty={difficulty} saved={mine} />;
}

function Game({ difficulty, saved }: { difficulty: Difficulty; saved: Saved | null }) {
  const router = useRouter();
  const [start] = useState(() => (saved && !isOver(saved.game) ? saved : { game: newGame(difficulty), seconds: 0 }));
  const [game, setGame] = useState(start.game);
  const [seconds, setSeconds] = useState(start.seconds);
  const [selected, setSelected] = useState(() => game.values.findIndex((v, i) => v !== game.solution[i]));
  const [notes, setNotes] = useState(false);
  const over = isOver(game);

  useEffect(() => {
    if (over) return;
    const id = setInterval(() => document.visibilityState === "visible" && setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [over]);

  useEffect(() => save({ game, seconds }), [game, seconds]);

  function update(next: GameState) {
    setGame(next);
    if (isSolved(next) && !isSolved(game)) {
      const { mistakes, hints, usedNotes } = next;
      const earned = recordWin({ difficulty, at: new Date(), seconds, mistakes, hints, usedNotes });
      router.replace(`/solved?d=${difficulty}&t=${seconds}&m=${mistakes}&h=${hints}&s=${earned.join(",")}`);
    }
  }

  const value = game.values[selected];
  const filled = 81 - squaresLeft(game);

  function cellClass(i: number) {
    const peer = i !== selected && (i % 9 === selected % 9 || Math.floor(i / 9) === Math.floor(selected / 9) || box(i) === box(selected));
    if (isWrong(game, i)) return `bg-cell-wrong text-digit-wrong font-semibold ${i === selected ? "ring-2 ring-ink ring-inset" : ""}`;
    const background =
      i === selected ? "bg-cell-selected" : value && game.values[i] === value ? "bg-cell-match" : peer ? "bg-cell-peer" : "bg-surface-raised";
    return `${background} ${game.puzzle[i] ? "text-ink font-semibold" : "text-digit-player font-medium"}`;
  }

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3.5 px-4 pt-4 pb-4">
      <header className="flex items-center gap-3">
        <Link href="/garden" aria-label="Back to garden" className="press-md grid size-11 place-items-center rounded-full bg-surface-raised text-ink">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </Link>
        <div className="flex flex-col">
          <h1 className="font-display text-section font-semibold">{difficultyNames[difficulty]}</h1>
          <span className="text-meta text-ink-muted tabular-nums">{clock(seconds)}</span>
        </div>
        <Link
          href="/stickers"
          className="press-md ml-auto flex h-11 items-center gap-1.5 rounded-full bg-sun-pale pr-3 pl-1.5 font-display text-label font-semibold text-ink"
        >
          <StickerArt id="ladybug-luck" earned size={30} tilt={-8} />
          Stickers
        </Link>
      </header>

      <div className="flex items-center gap-2.5">
        <div role="img" aria-label={`${MAX_MISTAKES - game.mistakes} of ${MAX_MISTAKES} leaves left`} className="flex gap-0.5">
          {Array.from({ length: MAX_MISTAKES }, (_, i) => (
            <svg key={i} aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
              <path
                d="M5 19 C5 9 11 4 20 4 C20 13 15 19 5 19z"
                className={i < MAX_MISTAKES - game.mistakes ? "fill-leaf-light" : "fill-board-gap"}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M5 19 L13 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ))}
        </div>
        <Progress value={filled} max={81} aria-label="Flower growth" className="flex-1">
          <ProgressTrack className="h-3 overflow-hidden rounded-full bg-line">
            <ProgressIndicator className="h-full rounded-full bg-leaf-light transition-[width]" />
          </ProgressTrack>
        </Progress>
        <span className="text-meta font-extrabold text-leaf">{squaresLeft(game)} left</span>
      </div>

      <div role="group" aria-label="Sudoku board" className="grid grid-cols-3 gap-1 rounded-tile border-2 border-ink bg-board-frame p-1">
        {digits.map((b) => (
          <div key={b} className="grid grid-cols-3 gap-px overflow-hidden rounded-cell bg-board-gap">
            {digits.map((c) => {
              const i = Math.floor((b - 1) / 3) * 27 + ((b - 1) % 3) * 3 + Math.floor((c - 1) / 3) * 9 + ((c - 1) % 3);
              const v = game.values[i];
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Row ${Math.floor(i / 9) + 1}, column ${(i % 9) + 1}, ${v || "empty"}`}
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`aspect-square cursor-pointer font-display text-digit-cell hover:brightness-95 active:brightness-90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ink focus-visible:ring-inset ${cellClass(i)}`}
                >
                  {v ? (
                    v
                  ) : (
                    <span aria-hidden="true" className="grid grid-cols-3 text-micro leading-none text-ink-muted">
                      {digits.map((d) => (
                        <span key={d}>{hasNote(game, i, d) ? d : " "}</span>
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {over ? (
        <section hidden={isSolved(game)} className="mt-1 flex flex-col items-center gap-3.5 text-center">
          <h2 className="font-display text-headline font-semibold">Out of leaves</h2>
          <p className="text-body text-ink-muted">This puzzle wilted. Plant a fresh one?</p>
          <div className="flex w-full flex-col gap-3.5">
            <button
              type="button"
              onClick={() => save({ game: newGame(difficulty), seconds: 0 })}
              className="press-lg min-h-14 rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf"
            >
              Try a new puzzle
            </button>
            <Link href="/garden" className="press-md grid min-h-13 place-items-center rounded-full bg-surface-raised font-display text-button font-semibold">
              Back to my garden
            </Link>
          </div>
        </section>
      ) : (
        <>
          <div className="mt-1 grid grid-cols-3 gap-2.5">
            <button type="button" onClick={() => update(undo(game))} className="press-md min-h-11.5 rounded-control bg-lilac-pale text-tool font-extrabold">
              Undo
            </button>
            <Toggle
              pressed={notes}
              onPressedChange={setNotes}
              className="press-md min-h-11.5 rounded-control bg-sky-pale text-tool font-extrabold text-ink data-pressed:translate-[3px] data-pressed:bg-sky data-pressed:shadow-none"
            >
              Notes
            </Toggle>
            <button type="button" onClick={() => update(hint(game, selected))} className="press-md min-h-11.5 rounded-control bg-sun-pale text-tool font-extrabold">
              Hint
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2.5">
            {digits.map((d) => {
              const left = remaining(game, d);
              return (
                <button
                  key={d}
                  type="button"
                  aria-label={notes ? `Note ${d}` : `Place ${d}`}
                  onClick={() => update(notes ? toggleNote(game, selected, d) : place(game, selected, d))}
                  className={`press-md flex h-14 flex-col items-center justify-center rounded-control bg-surface-raised ${left ? "" : "opacity-45"}`}
                >
                  <span className="font-display text-digit-key font-semibold">{d}</span>
                  <span className="text-micro font-extrabold text-ink-soft">{left ? `${left} left` : "done"}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-label="Erase"
              onClick={() => update(erase(game, selected))}
              className="press-md flex h-14 flex-col items-center justify-center rounded-control bg-petal-pale"
            >
              <span className="font-display text-digit-key font-semibold">×</span>
              <span className="text-micro font-extrabold text-ink-soft">erase</span>
            </button>
          </div>
        </>
      )}
    </main>
  );
}
