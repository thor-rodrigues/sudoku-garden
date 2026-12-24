"use client";

import Link from "next/link";
import { clock } from "@/lib/game";
import { useMessages, useProgress } from "@/lib/store";
import { currentStreak, longestStreak, totalWins, type Run } from "@/lib/stickers";
import { difficulties } from "@/lib/sudoku";
import { levels } from "../new/picker";

export default function Statistics() {
  const t = useMessages();
  const progress = useProgress();
  const runs = [...progress.runs].sort((a, b) => a.seconds - b.seconds);
  const average = runs.length ? clock(Math.round(runs.reduce((n, r) => n + r.seconds, 0) / runs.length)) : "–";
  const time = (run?: Run) => (run ? clock(run.seconds) : "–");
  const level = (run?: Run) => run && t.difficulties[run.difficulty];

  const facts: { label: string; value: string | number; note?: string }[] = [
    { label: t.played, value: progress.played },
    { label: t.solved, value: totalWins(progress) },
    { label: t.fastest, value: time(runs[0]), note: level(runs[0]) },
    { label: t.slowest, value: time(runs.at(-1)), note: level(runs.at(-1)) },
    { label: t.average, value: average },
    { label: t.flawless, value: runs.filter((r) => r.mistakes === 0).length },
    { label: t.currentStreak, value: t.days(currentStreak(progress.days, new Date())) },
    { label: t.longestStreak, value: t.days(longestStreak(progress.days)) },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-4 pb-8 lg:max-w-[1000px] lg:px-8 lg:pt-8">
      <header className="flex items-center gap-3.5">
        <Link href="/garden" aria-label={t.backToGarden} className="press-md grid size-11 shrink-0 place-items-center rounded-full bg-surface-raised text-ink">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </Link>
        <h1 className="font-display text-title font-semibold">{t.myStatistics}</h1>
      </header>

      {!runs.length && <p className="text-meta text-ink-muted">{t.noTimes}</p>}

      <dl className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
        {facts.map(({ label, value, note }) => (
          <div key={label} className="flex flex-col gap-0.5 rounded-tile border-2 border-line bg-surface-raised px-4 py-3">
            <dt className="text-meta text-ink-muted">{label}</dt>
            <dd className="flex items-baseline justify-between gap-2">
              <span className="font-display text-title font-semibold tabular-nums">{value}</span>
              {note && <span className="text-meta text-ink-muted">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-1 font-display text-section font-semibold">{t.solvedAtLevel}</h2>
      <ul className="grid gap-2.5 lg:grid-cols-4 lg:gap-4">
        {difficulties.map((d) => {
          const best = runs.find((r) => r.difficulty === d);
          return (
            <li key={d} className={`flex items-center gap-3.5 rounded-tile px-4 py-2.5 ${levels[d].fill}`}>
              <img src={levels[d].art} alt="" className="size-11 shrink-0" />
              <span className="flex flex-1 flex-col">
                <span className="font-display text-section font-semibold">{t.difficulties[d]}</span>
                {best && <span className="text-meta text-ink-soft">{t.best(clock(best.seconds))}</span>}
              </span>
              <span className="font-display text-title font-semibold tabular-nums">{progress.wins[d]}</span>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
