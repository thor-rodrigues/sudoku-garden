import Link from "next/link";
import SoundToggle from "./sound-toggle";
import StartOnAnyKey from "./start-on-any-key";

export default function Title() {
  return (
    <main data-tone="sky" className="relative mx-auto mb-[calc(-1*env(safe-area-inset-bottom))] flex w-full max-w-[430px] flex-1 flex-col items-center overflow-hidden px-6 lg:max-w-none">
      <StartOnAnyKey href="/garden" />
      <SoundToggle className="absolute top-3 left-5" />

      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <img src="/art/ines.svg" alt="" className="w-44 lg:w-56" />
        <h1 className="text-center font-display text-hero font-extrabold">
          <span className="block text-title tracking-normal text-ink-muted">Ines&apos;</span>
          Sudoku
          <br />
          Garden
        </h1>
      </div>

      <div className="mt-6 mb-10 flex w-full max-w-[382px] flex-col items-center gap-3">
        <Link href="/garden" className="press grid min-h-15 w-full place-items-center rounded-full bg-leaf font-display text-button-lg font-extrabold text-on-leaf">
          Start
        </Link>
        <p className="hidden text-meta text-ink-muted [@media(hover:hover)]:block">or press any key</p>
      </div>

      <div aria-hidden="true" className="relative -mx-6 mt-20 h-[calc(160px+env(safe-area-inset-bottom))] w-[calc(100%+3rem)] lg:h-48">
        <img src="/art/sun.svg" alt="" className="absolute -top-14 left-7/10 size-28" />
        <div className="absolute inset-0 bg-[url(/art/hills.svg)] bg-size-[auto_100%] bg-position-[left_bottom] bg-repeat-x" />
        {["coral", "yellow", "blue", "daisy", "red", "pink"].map((bloom, i) => (
          <img key={bloom} src={`/art/bloom-${bloom}.svg`} alt="" className="absolute h-20 lg:h-28" style={{ left: `${5 + i * 16}%`, bottom: `${[18, 6, 24, 8, 20, 5][i]}%` }} />
        ))}
      </div>
    </main>
  );
}
