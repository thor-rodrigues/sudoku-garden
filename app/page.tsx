import { Button } from "@ui-sdk/react/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-semibold">Ines&apos; Sudoku Garden</h1>
      <Button className="rounded-full bg-green-600 px-6 py-3 text-white">Play</Button>
    </main>
  );
}
