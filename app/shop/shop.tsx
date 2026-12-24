"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@ui-sdk/react/dialog";
import { playSound } from "@/lib/music";
import { decorations, flowers } from "@/lib/shop";
import { buyDecoration, toggleDecoration, useProgress } from "@/lib/store";
import Scene from "../garden/scene";

const shelf = [...decorations].sort((a, b) => a.price - b.price);
const amount = (n: number) => `${n} ${n === 1 ? "flower" : "flowers"}`;

export default function Shop() {
  const progress = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const balance = flowers(progress);
  const current = decorations.find((d) => d.id === open);
  const owned = current && current.id in progress.bought;
  const hidden = current && progress.hidden.includes(current.id);
  const missing = current ? current.price - balance : 0;

  return (
    <main data-tone="sun" className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3.5 px-4 pt-15 pb-8 lg:max-w-[1000px] lg:px-8 lg:pt-18">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top)+44px)] bg-[url(/art/awning.svg)] bg-size-[88px_44px] bg-bottom bg-repeat-x" />
      <header className="flex items-center gap-3.5">
        <Link href="/garden" aria-label="Back to garden" className="press grid size-11 shrink-0 place-items-center rounded-full bg-surface-raised text-ink">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </Link>
        <div className="flex flex-col">
          <h1 className="font-display text-title font-extrabold">Garden shop</h1>
          <p aria-live="polite" className="text-meta text-ink-muted">
            {amount(balance)} to spend
          </p>
        </div>
      </header>

      <div className="overflow-hidden rounded-panel border-10 border-surface-raised">
        <Scene progress={progress} className="aspect-2/1 lg:aspect-4/1" />
      </div>
      <p className="text-meta text-ink-muted">Every puzzle you solve grows a flower. Swap them for something nice.</p>

      <ul className="grid grid-cols-3 gap-2.5 lg:grid-cols-5 lg:gap-4">
        {shelf.map((d) => {
          const have = d.id in progress.bought;
          return (
            <li key={d.id} className="flex">
              <button
                type="button"
                onClick={() => setOpen(d.id)}
                className="flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-tile bg-surface-raised px-1 pt-2.5 pb-2 font-display text-label font-extrabold hover:brightness-97 active:brightness-93"
              >
                <img src={d.art} alt="" className="size-16 object-contain" />
                {d.name}
                <span className={`rounded-full px-2.5 py-0.5 font-body text-meta font-extrabold ${have ? "bg-leaf-pale text-leaf-deep" : "bg-sun-pale text-ink-soft"}`}>
                  {have ? "Yours" : amount(d.price)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog open={Boolean(current)} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <DialogBackdrop className="fixed inset-0 bg-scrim" />
        <DialogContent className="fixed inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none flex-col items-center gap-3 rounded-t-panel bg-surface px-5 pt-3.5 pb-[max(34px,env(safe-area-inset-bottom))] text-center text-ink lg:inset-auto lg:top-1/2 lg:left-1/2 lg:max-w-md lg:-translate-1/2 lg:rounded-panel lg:p-6">
          {current && (
            <>
              <span aria-hidden="true" className="h-1.25 w-11 rounded-full bg-line-locked lg:hidden" />
              <img src={current.art} alt="" className="size-32 object-contain" />
              <DialogTitle className="font-display text-title font-extrabold">{current.name}</DialogTitle>
              <DialogDescription className="text-body text-ink-soft">
                {owned
                  ? hidden
                    ? "It's resting in the shed."
                    : "It's in your garden."
                  : missing > 0
                    ? `It costs ${amount(current.price)}. Grow ${missing} more and it's yours.`
                    : `It costs ${amount(current.price)}. You'll have ${balance - current.price} left, and your wins stay as they are.`}
              </DialogDescription>
              <div className="mt-1.5 flex w-full flex-col gap-3.5">
                {owned ? (
                  <DialogClose
                    action={() => toggleDecoration(current.id)}
                    className="press min-h-14 rounded-full bg-leaf font-display text-button-lg font-extrabold text-on-leaf"
                  >
                    {hidden ? "Put it in my garden" : "Put it away"}
                  </DialogClose>
                ) : (
                  missing <= 0 && (
                    <DialogClose
                      data-no-tap-sound
                      action={() => {
                        buyDecoration(current.id);
                        playSound("sticker");
                      }}
                      className="press min-h-14 rounded-full bg-leaf font-display text-button-lg font-extrabold text-on-leaf"
                    >
                      Swap {amount(current.price)}
                    </DialogClose>
                  )
                )}
                <DialogClose className="press min-h-13 rounded-full bg-surface-raised font-display text-button font-extrabold text-ink">Back to the shop</DialogClose>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
