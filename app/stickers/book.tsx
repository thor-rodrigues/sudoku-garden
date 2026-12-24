"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@ui-sdk/react/dialog";
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress";
import { useLanguage, useMessages, useProgress } from "@/lib/store";
import { dayKey, stickers } from "@/lib/stickers";
import StickerArt from "../sticker-art";

const tilts = [-6, 4, -3, 5, -4, 3, -5, 4, -2, 5, -4, 3];

const formatDate = (key: string, language: string) =>
  new Date(`${key}T12:00`).toLocaleDateString(language, { month: "short", day: "numeric" });

export default function Book() {
  const t = useMessages();
  const language = useLanguage();
  const router = useRouter();
  const progress = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const today = dayKey(new Date());
  const collected = stickers.filter((s) => progress.stickers[s.id]).length;
  const current = stickers.find((s) => s.id === open);
  const earnedOn = current && progress.stickers[current.id];
  const hint = current && !earnedOn ? current.progress?.(progress, new Date(), t) : null;

  return (
    <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3.5 px-4 pt-4 pb-8 lg:max-w-[1000px] lg:px-8 lg:pt-8">
      <header className="flex items-center gap-3.5">
        <button
          type="button"
          aria-label={t.back}
          onClick={() => (history.length > 1 ? router.back() : router.push("/garden"))}
          className="press-md grid size-11 shrink-0 place-items-center rounded-full bg-surface-raised text-ink"
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </button>
        <div className="flex flex-col">
          <h1 className="font-display text-title font-semibold">{t.stickerBook}</h1>
          <p className="text-meta text-ink-muted">
            {t.collectedCount(collected, stickers.length)}
          </p>
        </div>
      </header>

      <Progress value={collected} max={stickers.length} aria-label={t.stickersCollected}>
        <ProgressTrack className="h-3 overflow-hidden rounded-full bg-line">
          <ProgressIndicator className="h-full rounded-full bg-marigold" />
        </ProgressTrack>
      </Progress>
      <p className="text-meta text-ink-muted">{t.pickSticker}</p>

      <ul className="grid grid-cols-3 gap-2.5 lg:grid-cols-7 lg:gap-4">
        {stickers.map((s, i) => {
          const earned = Boolean(progress.stickers[s.id]);
          return (
            <li key={s.id} className="flex">
              <button
                type="button"
                aria-label={`${t.stickers[s.id].name}, ${earned ? t.collected : t.notCollected}`}
                onClick={() => setOpen(s.id)}
                className={`relative flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-tile border-2 px-1 pt-2.5 pb-2 font-display text-label font-semibold hover:brightness-97 active:brightness-93 ${
                  earned ? "border-line bg-surface-raised text-ink" : "border-dashed border-line-locked bg-surface-locked text-ink-locked"
                }`}
              >
                {progress.stickers[s.id] === today && (
                  <span className="absolute -top-2.5 -right-1 rounded-full border-2 border-ink bg-petal-pale px-2 font-body text-micro font-extrabold text-ink">{t.new}</span>
                )}
                <StickerArt id={s.id} earned={earned} size={60} tilt={tilts[i % tilts.length]} />
                {t.stickers[s.id].name}
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog open={Boolean(current)} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <DialogBackdrop className="fixed inset-0 bg-scrim" />
        <DialogContent className="fixed inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none flex-col items-center gap-3 rounded-t-panel border-t-2 border-ink bg-surface px-5 pt-3.5 pb-[max(34px,env(safe-area-inset-bottom))] text-center text-ink lg:inset-auto lg:top-1/2 lg:left-1/2 lg:max-w-md lg:-translate-1/2 lg:rounded-panel lg:border-2 lg:p-6">
          {current && (
            <>
              <span aria-hidden="true" className="h-1.25 w-11 rounded-full bg-line-locked lg:hidden" />
              <StickerArt id={current.id} earned={Boolean(earnedOn)} size={128} tilt={-6} />
              <span
                className={`rounded-full px-3 py-1 text-eyebrow font-extrabold ${earnedOn ? "bg-leaf-pale text-leaf-deep" : "bg-line text-ink-soft"}`}
              >
                {earnedOn ? `${t.collected} · ${formatDate(earnedOn, language)}` : t.notCollected}
              </span>
              <DialogTitle className="font-display text-title font-semibold">{t.stickers[current.id].name}</DialogTitle>
              <div className="flex w-full flex-col gap-1 rounded-tile border-2 border-line bg-surface-raised px-4 py-3.5">
                <span className="text-eyebrow font-extrabold text-ink-muted uppercase">{earnedOn ? t.earnedBy : t.howToGet}</span>
                <DialogDescription className="text-body font-extrabold">{t.stickers[current.id].how}</DialogDescription>
                {hint && <span className="text-meta text-leaf">{hint}</span>}
              </div>
              <DialogClose className="press-lg mt-1 min-h-13 w-full rounded-full bg-leaf font-display text-button font-semibold text-on-leaf">
                {t.backToStickers}
              </DialogClose>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
