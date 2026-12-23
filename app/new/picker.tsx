"use client";

import Link from "next/link";
import { newGame } from "@/lib/game";
import { playSound } from "@/lib/music";
import { save, useProgress } from "@/lib/store";
import { difficulties, difficultyNames, type Difficulty } from "@/lib/sudoku";

export const levels: Record<Difficulty, { level: string; mood: string; fill: string; art: string }> = {
  seedling: { level: "Easy", mood: "a gentle warm-up", fill: "bg-leaf-pale", art: "/art/seedling.svg" },
  sprout: { level: "Medium", mood: "a cozy challenge", fill: "bg-sun-pale", art: "/art/sprout.svg" },
  bud: { level: "Hard", mood: "for focused evenings", fill: "bg-petal-pale", art: "/art/bud.svg" },
  bloom: { level: "Expert", mood: "for true gardeners", fill: "bg-lilac-pale", art: "/art/bloom-flower.svg" },
};

export default function Picker() {
  const bloomOpen = useProgress().wins.bud > 0;

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4.5 px-5 pt-4 pb-8 lg:max-w-[860px] lg:justify-center lg:px-8">
      <header className="flex items-center gap-3.5">
        <Link href="/garden" aria-label="Back to garden" className="press-md grid size-11 shrink-0 place-items-center rounded-full bg-surface-raised text-ink">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </Link>
        <h1 className="font-display text-title font-semibold">What will you plant?</h1>
      </header>
      <p className="text-body text-ink-muted">Each level grows a different kind of flower.</p>

      <nav aria-label="Difficulty" className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-5">
        {difficulties.map((d) => {
          const { level, mood, fill, art } = levels[d];
          const locked = d === "bloom" && !bloomOpen;
          const content = (
            <>
              <img src={art} alt="" className={`size-14 shrink-0 lg:size-20 ${locked ? "opacity-40 grayscale" : ""}`} />
              <span className="flex flex-1 flex-col">
                <span className="font-display text-section font-semibold">{difficultyNames[d]}</span>
                <span className={`text-meta ${locked ? "text-ink-locked" : "text-ink-soft"}`}>
                  {level} · {locked ? "win a Bud puzzle to unlock" : mood}
                </span>
              </span>
            </>
          );
          return locked ? (
            <div key={d} aria-disabled="true" className="flex items-center gap-3.5 rounded-card border-2 border-dashed border-line-locked bg-surface-locked px-4 py-3.5 text-ink-locked lg:py-6">
              {content}
              <svg role="img" aria-label="Locked" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="11" width="14" height="10" rx="2.5" />
                <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" />
              </svg>
            </div>
          ) : (
            <Link
              key={d}
              href={`/play/${d}`}
              data-no-tap-sound
              onClick={() => {
                playSound("start");
                save({ game: newGame(d), seconds: 0 });
              }}
              className={`press-lg flex items-center gap-3.5 rounded-card px-4 py-3.5 text-ink lg:py-6 ${fill}`}
            >
              {content}
            </Link>
          );
        })}
      </nav>
    </main>
  );
}
