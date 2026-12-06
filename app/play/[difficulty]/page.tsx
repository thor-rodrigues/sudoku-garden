import { difficulties } from "@/lib/sudoku";
import ClientOnly from "../../client-only";
import GameScreen from "./game-screen";

export function generateStaticParams() {
  return difficulties.map((difficulty) => ({ difficulty }));
}

export default function Play() {
  return (
    <ClientOnly>
      <GameScreen />
    </ClientOnly>
  );
}
