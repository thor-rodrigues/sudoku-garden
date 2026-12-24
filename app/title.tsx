"use client";

import Link from "next/link";
import { useMessages } from "@/lib/store";
import LanguageSelect from "./language-select";
import SoundToggle from "./sound-toggle";
import StartOnAnyKey from "./start-on-any-key";

export default function Title() {
  const t = useMessages();
  return (
    <main className="relative mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center overflow-hidden px-6 lg:max-w-none">
      <StartOnAnyKey href="/garden" />
      <div className="absolute top-3 left-5 z-10 flex gap-2.5">
        <SoundToggle />
        <LanguageSelect />
      </div>
      <img src="/art/sun.webp" alt="" className="absolute top-3 right-4 size-32" />

      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <img src="/art/ines.webp" alt="" className="w-36 lg:w-48" />
        <h1 className="text-center font-display text-hero font-semibold whitespace-pre-line">
          <span className="block text-section text-ink-muted">{t.ownerLine}</span>
          {t.gameName}
        </h1>
      </div>

      <div className="mb-10 flex w-full max-w-[382px] flex-col items-center gap-3">
        <Link href="/garden" className="press-lg grid min-h-15 w-full place-items-center rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf">
          {t.start}
        </Link>
        <p className="hidden text-meta text-ink-muted [@media(hover:hover)]:block">{t.anyKey}</p>
      </div>

      <div aria-hidden="true" className="relative -mx-6 mt-6 h-40 w-[calc(100%+3rem)] lg:h-48 bg-[url(/art/grass.webp)] bg-size-[auto_100%] bg-position-[left_bottom] bg-repeat-x" />
    </main>
  );
}
