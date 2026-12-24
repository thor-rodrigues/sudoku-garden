"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { clock, isOver, squaresLeft } from "@/lib/game";
import { flowers } from "@/lib/shop";
import { save, useProgress, useSaved } from "@/lib/store";
import { stickers, totalWins } from "@/lib/stickers";
import { difficultyNames } from "@/lib/sudoku";
import SoundToggle from "../sound-toggle";
import StickerArt from "../sticker-art";
import Scene from "./scene";

function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

export default function Home() {
  const router = useRouter();
  const stored = useSaved();
  const saved = stored && !isOver(stored.game) ? stored : null;
  const progress = useProgress();
  const count = flowers(progress);
  const shelf = [...stickers].sort((a, b) => Number(!progress.stickers[a.id]) - Number(!progress.stickers[b.id])).slice(0, 6);
  const collected = stickers.filter((s) => progress.stickers[s.id]).length;

  return (
    <main className="relative mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-5 overflow-hidden px-5 pt-17 pb-8 lg:grid lg:max-w-[1000px] lg:grid-cols-2 lg:content-center lg:gap-x-8 lg:gap-y-6 lg:px-8">
      <img src="/art/sun.webp" alt="" className="absolute top-2 right-4 size-26" />
      <SoundToggle className="absolute top-3 left-5" />

      <header className="flex flex-col gap-0.5 lg:col-span-2">
        <p className="text-body text-ink-muted">{greeting()}, Ines</p>
        <h1 className="font-display text-display font-semibold">
          Your Sudoku
          <br />
          Garden
        </h1>
      </header>

      <div className="flex flex-col gap-3.5">
        {saved ? (
          <Link href={`/play/${saved.game.difficulty}`} className="press-lg flex items-center gap-3.5 rounded-card bg-leaf px-4 py-3.5 text-on-leaf">
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-display text-section font-semibold">Continue puzzle</span>
              <span className="text-meta">
                {difficultyNames[saved.game.difficulty]} · {clock(saved.seconds)} · {squaresLeft(saved.game)} left
              </span>
            </span>
            <PlayIcon />
          </Link>
        ) : (
          <Link href="/new" className="press-lg flex items-center gap-3.5 rounded-card bg-leaf p-4 text-on-leaf">
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-display text-section font-semibold">Start a new game</span>
              <span className="text-meta">Pick a difficulty and plant a puzzle</span>
            </span>
            <PlusIcon />
          </Link>
        )}
        {saved && (
          <AlertDialog>
            <AlertDialogTrigger className="press-md min-h-13 rounded-full bg-surface-raised font-display text-button font-semibold text-ink">
              Start a new game
            </AlertDialogTrigger>
            <AlertDialogBackdrop className="fixed inset-0 bg-scrim" />
            <AlertDialogContent className="fixed inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none flex-col items-center gap-3.5 rounded-t-panel border-t-2 border-ink bg-surface px-5 pt-3.5 pb-[max(34px,env(safe-area-inset-bottom))] text-center text-ink lg:inset-auto lg:top-1/2 lg:left-1/2 lg:max-w-md lg:-translate-1/2 lg:rounded-panel lg:border-2 lg:p-6">
              <span aria-hidden="true" className="h-1.25 w-11 rounded-full bg-line-locked lg:hidden" />
              <AlertDialogTitle className="font-display text-title font-semibold">Start a new game?</AlertDialogTitle>
              <AlertDialogDescription className="text-body text-ink-soft">
                Your {difficultyNames[saved.game.difficulty]} puzzle ({clock(saved.seconds)}, {squaresLeft(saved.game)} squares left) will be lost, and its
                flower won&apos;t bloom.
              </AlertDialogDescription>
              <div className="mt-1.5 flex w-full flex-col gap-3.5">
                <AlertDialogClose
                  action={() => router.push(`/play/${saved.game.difficulty}`)}
                  className="press-lg min-h-14 rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf"
                >
                  Keep playing
                </AlertDialogClose>
                <AlertDialogClose
                  action={() => {
                    save(null);
                    router.push("/new");
                  }}
                  className="press-md min-h-13 rounded-full bg-coral-soft font-display text-button font-semibold text-ink"
                >
                  Yes, start fresh
                </AlertDialogClose>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        )}
        <Link href="/statistics" className="press-md grid min-h-13 place-items-center rounded-full bg-sun-pale font-display text-button font-semibold text-ink">
          Statistics
        </Link>
      </div>

      <Link
        href="/shop"
        className="mt-auto overflow-hidden rounded-panel border-2 border-line bg-surface-raised text-ink hover:border-line-locked lg:order-last lg:col-span-2 lg:mt-0"
      >
        <span className="flex items-baseline justify-between px-4 pt-4">
          <span className="font-display text-section font-semibold">Your garden</span>
          <span className="text-meta font-extrabold text-leaf">
            {count} {count === 1 ? "flower" : "flowers"} · Shop
          </span>
        </span>
        {totalWins(progress) === 0 && <span className="block px-4 pt-2 text-meta text-ink-muted">Your first flower blooms when you solve a puzzle.</span>}
        <Scene progress={progress} className="aspect-2/1 lg:aspect-4/1" />
      </Link>

      <Link href="/stickers" className="flex flex-col gap-2.5 rounded-panel border-2 border-line bg-surface-raised px-4 py-3.5 text-ink hover:border-line-locked">
        <span className="flex items-baseline justify-between">
          <span className="font-display text-section font-semibold">My stickers</span>
          <span className="text-meta font-extrabold text-leaf">
            {collected} of {stickers.length} · See all
          </span>
        </span>
        <span className="flex justify-between">
          {shelf.map((s, i) => (
            <StickerArt key={s.id} id={s.id} earned={Boolean(progress.stickers[s.id])} size={44} tilt={[-6, 4, -3, 5, -4, 3][i]} />
          ))}
        </span>
      </Link>
    </main>
  );
}

function PlayIcon() {
  return (
    <span aria-hidden="true" className="grid size-11.5 place-items-center rounded-full border-2 border-ink bg-surface">
      <svg width="18" height="18" viewBox="0 0 24 24" className="fill-leaf stroke-leaf" strokeWidth="2" strokeLinejoin="round">
        <path d="M8 5 L19 12 L8 19z" />
      </svg>
    </span>
  );
}

function PlusIcon() {
  return (
    <span aria-hidden="true" className="grid size-11.5 place-items-center rounded-full border-2 border-ink bg-surface">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="stroke-leaf" strokeWidth="3" strokeLinecap="round">
        <path d="M12 5 V19 M5 12 H19" />
      </svg>
    </span>
  );
}
