"use client";

import { useState, type ChangeEvent } from "react";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@ui-sdk/react/alert-dialog";
import { readBackup } from "@/lib/backup";
import { restoreProgress, useProgress } from "@/lib/store";
import { dayKey, totalWins, type Progress } from "@/lib/stickers";

const wins = (p: Progress) => `${totalWins(p)} ${totalWins(p) === 1 ? "win" : "wins"}`;

export default function Backup() {
  const progress = useProgress();
  const [found, setFound] = useState<Progress | null>(null);
  const [message, setMessage] = useState("");

  async function saveCopy() {
    setMessage("");
    // Plain text because phones refuse to share .json files.
    const file = new File([JSON.stringify(progress)], `sudoku-garden-${dayKey(new Date())}.txt`, { type: "text/plain" });
    // Home screen apps on iPhone can't download, so phones get the share sheet.
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch((error: Error) => {
        if (error.name !== "AbortError") setMessage("That didn't work. Please try again.");
      });
      return;
    }
    const url = URL.createObjectURL(file);
    Object.assign(document.createElement("a"), { href: url, download: file.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function openCopy(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    const backup = readBackup(await file.text());
    // Otherwise picking the same file again does nothing.
    input.value = "";
    setFound(backup);
    setMessage(backup ? "" : "That file isn't a saved garden.");
  }

  return (
    <section className="mt-1 flex flex-col gap-3.5">
      <div className="flex flex-col gap-0.5">
        <h2 className="font-display text-section font-semibold">Keep my garden safe</h2>
        <p className="text-meta text-ink-muted">Your garden lives only on this device. Save a copy now and then, or use one to move it to a new phone.</p>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <button type="button" onClick={saveCopy} className="press-md min-h-13 rounded-full bg-sun-pale font-display text-button font-semibold text-ink">
          Save a copy
        </button>
        <label className="press-md grid min-h-13 place-items-center rounded-full bg-surface-raised font-display text-button font-semibold text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink">
          Bring back a copy
          <input type="file" accept=".txt,text/plain" onChange={openCopy} className="sr-only" />
        </label>
      </div>
      <p role="status" className="text-meta">
        {message}
      </p>

      <AlertDialog open={Boolean(found)} onOpenChange={(isOpen) => !isOpen && setFound(null)}>
        <AlertDialogBackdrop className="fixed inset-0 bg-scrim" />
        <AlertDialogContent className="fixed inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none flex-col items-center gap-3.5 rounded-t-panel border-t-2 border-ink bg-surface px-5 pt-3.5 pb-[max(34px,env(safe-area-inset-bottom))] text-center text-ink lg:inset-auto lg:top-1/2 lg:left-1/2 lg:max-w-md lg:-translate-1/2 lg:rounded-panel lg:border-2 lg:p-6">
          {found && (
            <>
              <span aria-hidden="true" className="h-1.25 w-11 rounded-full bg-line-locked lg:hidden" />
              <AlertDialogTitle className="font-display text-title font-semibold">Bring back this garden?</AlertDialogTitle>
              <AlertDialogDescription className="text-body text-ink-soft">
                The copy has {wins(found)}. The garden on this device, with {wins(progress)}, its stickers and decorations, will be replaced.
              </AlertDialogDescription>
              <div className="mt-1.5 flex w-full flex-col gap-3.5">
                <AlertDialogClose className="press-lg min-h-14 rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf">Keep this garden</AlertDialogClose>
                <AlertDialogClose
                  action={() => {
                    restoreProgress(found);
                    setMessage("Your garden is back.");
                  }}
                  className="press-md min-h-13 rounded-full bg-coral-soft font-display text-button font-semibold text-ink"
                >
                  Yes, replace it
                </AlertDialogClose>
              </div>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
