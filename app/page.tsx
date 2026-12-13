import Link from "next/link";
import SoundToggle from "./sound-toggle";
import StartOnAnyKey from "./start-on-any-key";

const flowers = [8, 26, 50, 74, 92];
const blooms = ["bloom-coral", "bloom-yellow", "bloom-pink", "bloom-coral", "bloom-yellow"];

export default function Title() {
  return (
    <main className="relative mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center overflow-hidden px-6">
      <StartOnAnyKey href="/garden" />
      <SoundToggle className="absolute top-3 left-5" />
      <img src="/art/sun.webp" alt="" className="absolute top-3 right-4 size-32" />

      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <img src="/art/ines.webp" alt="" className="w-36" />
        <h1 className="text-center font-display text-hero font-semibold">
          <span className="block text-section text-ink-muted">Ines&apos;</span>
          Sudoku
          <br />
          Garden
        </h1>
      </div>

      <div className="mb-10 flex w-full flex-col items-center gap-3">
        <Link href="/garden" className="press-lg grid min-h-15 w-full place-items-center rounded-full bg-leaf font-display text-button-lg font-semibold text-on-leaf">
          Start
        </Link>
        <p className="hidden text-meta text-ink-muted [@media(hover:hover)]:block">or press any key</p>
      </div>

      <div aria-hidden="true" className="relative -mx-6 h-40 w-[calc(100%+3rem)]">
        {flowers.map((x, i) => (
          <img key={x} src={`/art/${blooms[i]}.webp`} alt="" className="absolute w-12" style={{ left: `calc(${x}% - 24px)`, top: i % 2 ? 8 : 28 }} />
        ))}
        <img src="/art/grass.svg" alt="" className="absolute inset-x-0 bottom-0 h-14 w-full" />
      </div>
    </main>
  );
}
