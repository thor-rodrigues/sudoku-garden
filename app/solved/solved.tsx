"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MAX_MISTAKES, clock } from "@/lib/game";
import { difficultyNames, type Difficulty } from "@/lib/sudoku";

export default function Solved() {
  const params = useSearchParams();
  const difficulty = params.get("d") as Difficulty;
  // Not notFound(): this also runs while navigating away, and Next's 404 styles would stay behind.
  if (!(difficulty in difficultyNames)) return null;
  const leaves = MAX_MISTAKES - Number(params.get("m"));
  const hints = Number(params.get("h"));

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center gap-4 px-5 pt-12 pb-8">
      <img src="/art/bloom.svg" alt="A smiling pink flower in a clay pot" className="h-62.5 w-57.5" />
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="font-display text-headline font-semibold">A new flower bloomed!</h1>
        <p className="text-body text-ink-muted">
          {difficultyNames[difficulty]} puzzle solved in {clock(Number(params.get("t")))}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <span className="rounded-full border-2 border-line bg-surface-raised px-3 py-1.5 text-meta">
          {leaves} of {MAX_MISTAKES} leaves kept
        </span>
        <span className="rounded-full border-2 border-line bg-surface-raised px-3 py-1.5 text-meta">
          {hints === 0 ? "No hints" : hints === 1 ? "1 hint used" : `${hints} hints used`}
        </span>
      </div>
      <div className="mt-auto flex w-full flex-col gap-3.5">
        <Link href="/garden" className="press-lg grid min-h-14 place-items-center rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf">
          Plant it in my garden
        </Link>
        <Link href="/new" className="press-md grid min-h-13 place-items-center rounded-full bg-surface-raised font-display text-button font-semibold text-ink">
          Play another
        </Link>
      </div>
    </main>
  );
}
