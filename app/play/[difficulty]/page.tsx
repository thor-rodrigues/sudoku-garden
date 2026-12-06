import type { Difficulty } from "@/lib/sudoku";
import GameScreen from "./loader";

const difficulties: Difficulty[] = ["seedling", "sprout", "bud", "bloom"];

export function generateStaticParams() {
  return difficulties.map((difficulty) => ({ difficulty }));
}

export default function Play() {
  return <GameScreen />;
}
