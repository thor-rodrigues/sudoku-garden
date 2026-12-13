"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MAX_MISTAKES, clock } from "@/lib/game";
import { stickers } from "@/lib/stickers";
import { difficultyNames, type Difficulty } from "@/lib/sudoku";
import StickerArt from "../sticker-art";

export default function Solved() {
  const params = useSearchParams();
  const difficulty = params.get("d") as Difficulty;
  // Not notFound(): this also runs while navigating away, and Next's 404 styles would stay behind.
  if (!(difficulty in difficultyNames)) return null;
  const leaves = MAX_MISTAKES - Number(params.get("m"));
  const earned = stickers.filter((s) => params.get("s")?.split(",").includes(s.id));

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center gap-4 px-5 pt-12 pb-8 lg:grid lg:max-w-[900px] lg:grid-cols-2 lg:content-center lg:gap-x-12 lg:px-8">
      <img src="/art/bloom.svg" alt="A smiling pink flower in a clay pot" className={`lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:h-auto lg:w-full lg:max-w-sm lg:justify-self-center ${earned.length ? "h-50 w-46" : "h-62.5 w-57.5"}`} />
      <div className="flex flex-col items-center gap-1 text-center lg:col-start-2">
        <h1 className="font-display text-headline font-semibold">A new flower bloomed!</h1>
        <p className="text-body text-ink-muted">
          {difficultyNames[difficulty]} puzzle solved in {clock(Number(params.get("t")))}
        </p>
      </div>
      {earned.length > 0 && (
        <Link href="/stickers" className="press-lg flex w-full items-center gap-3.5 rounded-card bg-sun-pale lg:col-start-2 px-3.5 py-3 text-ink">
          <StickerArt id={earned[0].id} earned size={64} tilt={-8} />
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-eyebrow font-extrabold text-ink-soft uppercase">{earned.length > 1 ? `${earned.length} new stickers` : "New sticker"}</span>
            <span className="font-display text-section font-semibold">{earned[0].name}</span>
            <span className="text-meta">{earned.length > 1 ? `and ${earned.slice(1).map((s) => s.name).join(", ")}` : earned[0].how}</span>
          </span>
        </Link>
      )}
      <div className="flex flex-wrap justify-center gap-2 lg:col-start-2">
        <span className="rounded-full border-2 border-line bg-surface-raised px-3 py-1.5 text-meta">
          {leaves} of {MAX_MISTAKES} leaves kept
        </span>
      </div>
      <div className="mt-auto flex w-full flex-col gap-3.5 lg:col-start-2 lg:mt-2">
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
