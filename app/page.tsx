import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-5 px-5 pt-14">
      <header className="flex flex-col gap-0.5">
        <p className="text-body text-ink-muted">Good evening, Ines</p>
        <h1 className="font-display text-display font-semibold">
          Your Sudoku
          <br />
          Garden
        </h1>
      </header>
      <Link
        href="/play/sprout"
        className="press-lg flex flex-col gap-0.5 rounded-card bg-leaf px-4 py-3.5 text-on-leaf"
      >
        <span className="font-display text-section font-semibold">Start a new game</span>
        <span className="text-meta">Plant a Sprout puzzle</span>
      </Link>
    </main>
  );
}
