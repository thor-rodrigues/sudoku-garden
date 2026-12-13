"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress";
import {
  MAX_MISTAKES,
  clock,
  erase,
  isOver,
  isSolved,
  isWrong,
  newGame,
  place,
  remaining,
  squaresLeft,
  undo,
  type Game as GameState,
} from "@/lib/game";
import { playSound, type Sound } from "@/lib/music";
import { recordWin, save, useSaved, type Saved } from "@/lib/store";
import { difficultyNames, type Difficulty } from "@/lib/sudoku";
import SoundToggle from "../../sound-toggle";
import StickerArt from "../../sticker-art";

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const box = (i: number) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3);

function soundFor(prev: GameState, next: GameState): Sound | null {
  if (isSolved(next)) return "solved";
  if (next.mistakes > prev.mistakes) return "mistake";
  const cell = next.values.findIndex((v, i) => v !== prev.values[i]);
  if (cell < 0) return null;
  if (!next.values[cell]) return "erase";
  const done = (same: (i: number) => boolean) => next.values.every((v, i) => !same(i) || v === next.solution[i]);
  const row = (i: number) => Math.floor(i / 9) === Math.floor(cell / 9);
  const col = (i: number) => i % 9 === cell % 9;
  return done(row) || done(col) || done((i) => box(i) === box(cell)) ? "complete" : "place";
}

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
  const over = isOver(game);

  useEffect(() => {
    if (over) return;
    const id = setInterval(() => document.visibilityState === "visible" && setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [over]);

  useEffect(() => save({ game, seconds }), [game, seconds]);

  useEffect(() => {
    if (over) return;
    function onKey(e: KeyboardEvent) {
      if (e.altKey || ((e.metaKey || e.ctrlKey) && e.key !== "z")) return;
      if (e.target instanceof Element && e.target.closest("[role=alertdialog]")) return;
      const row = Math.floor(selected / 9), col = selected % 9;
      const key = e.key.toLowerCase();
      if (key.startsWith("arrow")) {
        const [dr, dc] = { arrowup: [-1, 0], arrowdown: [1, 0], arrowleft: [0, -1], arrowright: [0, 1] }[key] ?? [0, 0];
        setSelected(((row + dr + 9) % 9) * 9 + ((col + dc + 9) % 9));
        // Otherwise the focus ring stays on the clicked cell while the selection moves away.
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      } else if (e.repeat) return;
      else if (/^[1-9]$/.test(key)) update(place(game, selected, +key));
      else if (key === "backspace" || key === "delete" || key === "0") update(erase(game, selected));
      else if (key === "z") update(undo(game));
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function update(next: GameState) {
    if (next === game) return;
    setGame(next);
    const sound = soundFor(game, next);
    if (sound) playSound(sound);
    if (isSolved(next) && !isSolved(game)) {
      const earned = recordWin({ difficulty, at: new Date(), seconds, mistakes: next.mistakes });
      if (earned.length) setTimeout(() => playSound("sticker"), 900);
      router.replace(`/solved?d=${difficulty}&t=${seconds}&m=${next.mistakes}&s=${earned.join(",")}`);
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

  const back = (
    <Link href="/garden" aria-label="Back to garden" className="press-md grid size-11 place-items-center rounded-full bg-surface-raised text-ink">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5 L8 12 L15 19" />
      </svg>
    </Link>
  );
  const stickersLink = (
    <Link href="/stickers" className="press-md flex h-11 items-center gap-1.5 rounded-full bg-sun-pale pr-3 pl-1.5 font-display text-label font-semibold text-ink">
      <StickerArt id="ladybug-luck" earned size={30} tilt={-8} />
      Stickers
    </Link>
  );
  const leaves = (
    <div role="img" aria-label={`${MAX_MISTAKES - game.mistakes} of ${MAX_MISTAKES} leaves left`} className="flex gap-0.5">
      {Array.from({ length: MAX_MISTAKES }, (_, i) => (
        <img key={i} src="/art/leaf.webp" alt="" className={`h-6 w-auto lg:h-8 ${i < MAX_MISTAKES - game.mistakes ? "" : "opacity-40 grayscale"}`} />
      ))}
    </div>
  );

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3 px-4 pt-2 pb-3 lg:grid lg:max-w-[1000px] lg:grid-cols-[minmax(0,1fr)_340px] lg:content-center lg:gap-x-10 lg:pt-20 lg:pb-6">
      <div className="fixed inset-x-0 top-0 hidden items-center justify-between px-6 pt-5 lg:flex">
        <div className="flex items-center gap-4">
          {back}
          {leaves}
        </div>
        <div className="flex items-center gap-3">
          {stickersLink}
          <SoundToggle />
        </div>
      </div>
      <header className="flex items-center gap-3 lg:col-start-2">
        <div className="lg:hidden">{back}</div>
        <div className="flex flex-col">
          <h1 className="font-display text-section font-semibold">{difficultyNames[difficulty]}</h1>
          <span className="text-meta text-ink-muted tabular-nums">{clock(seconds)}</span>
        </div>
        <div className="ml-auto lg:hidden">{stickersLink}</div>
      </header>

      <div className="flex items-center gap-2.5 lg:col-start-2">
        <div className="lg:hidden">{leaves}</div>
        <Progress value={filled} max={81} aria-label="Flower growth" className="flex-1">
          <ProgressTrack className="h-3 overflow-hidden rounded-full bg-line">
            <ProgressIndicator className="h-full rounded-full bg-leaf-light transition-[width]" />
          </ProgressTrack>
        </Progress>
        <span className="text-meta font-extrabold text-leaf">{squaresLeft(game)} left</span>
      </div>

      <div role="group" aria-label="Sudoku board" className="grid grid-cols-3 gap-1 rounded-tile border-2 border-ink bg-board-frame p-1 lg:col-start-1 lg:row-span-6 lg:row-start-1 lg:w-[min(100%,calc(100dvh-6.5rem))] lg:justify-self-end">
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
                  className={`aspect-square cursor-pointer font-display text-digit-cell hover:brightness-95 active:brightness-90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ink focus-visible:ring-inset lg:text-title ${cellClass(i)}`}
                >
                  {v || ""}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {over ? (
        <section hidden={isSolved(game)} className="mt-1 flex lg:col-start-2 flex-col items-center gap-3.5 text-center">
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
          <div className="grid grid-cols-2 gap-2.5 lg:col-start-2">
            <AlertDialog>
              <AlertDialogTrigger className="press-md min-h-11 rounded-control bg-coral-soft text-tool font-extrabold text-ink">Give up</AlertDialogTrigger>
              <AlertDialogBackdrop className="fixed inset-0 bg-scrim" />
              <AlertDialogContent className="fixed inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none flex-col items-center gap-3.5 rounded-t-panel border-t-2 border-ink bg-surface px-5 pt-3.5 pb-[max(34px,env(safe-area-inset-bottom))] text-center text-ink lg:inset-auto lg:top-1/2 lg:left-1/2 lg:max-w-md lg:-translate-1/2 lg:rounded-panel lg:border-2 lg:p-6">
                <span aria-hidden="true" className="h-1.25 w-11 rounded-full bg-line-locked lg:hidden" />
                <AlertDialogTitle className="font-display text-title font-semibold">Give up this puzzle?</AlertDialogTitle>
                <AlertDialogDescription className="text-body text-ink-soft">
                  Its flower won&apos;t bloom, and you&apos;ll get a fresh {difficultyNames[difficulty]} puzzle.
                </AlertDialogDescription>
                <div className="mt-1.5 flex w-full flex-col gap-3.5">
                  <AlertDialogClose className="press-lg min-h-14 rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf">
                    Keep playing
                  </AlertDialogClose>
                  <AlertDialogClose
                    action={() => save({ game: newGame(difficulty), seconds: 0 })}
                    className="press-md min-h-13 rounded-full bg-coral-soft font-display text-button font-semibold text-ink"
                  >
                    Yes, new puzzle
                  </AlertDialogClose>
                </div>
              </AlertDialogContent>
            </AlertDialog>
            <button type="button" onClick={() => update(undo(game))} className="press-md min-h-11 rounded-control bg-lilac-pale text-tool font-extrabold">
              Undo
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2.5 lg:col-start-2 lg:grid-cols-3">
            {digits.map((d) => {
              const left = remaining(game, d);
              return (
                <button
                  key={d}
                  type="button"
                  aria-label={`Place ${d}`}
                  onClick={() => update(place(game, selected, d))}
                  className={`press-md flex h-13 flex-col items-center justify-center rounded-control bg-surface-raised ${left ? "" : "opacity-45"}`}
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
              className="press-md flex h-13 flex-col items-center justify-center rounded-control bg-petal-pale lg:col-span-3"
            >
              <span className="font-display text-digit-key font-semibold">×</span>
              <span className="text-micro font-extrabold text-ink-soft">erase</span>
            </button>
          </div>

          <p className="hidden text-center text-meta text-ink-muted lg:col-start-2 [@media(hover:hover)]:block">
            Arrows move · 1–9 place · Delete erases · Z undo
          </p>
        </>
      )}
    </main>
  );
}
