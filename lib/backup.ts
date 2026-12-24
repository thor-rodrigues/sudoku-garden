import { emptyProgress, type Progress } from "./stickers";
import { difficulties } from "./sudoku";

const isRecord = (value: unknown, type: "number" | "string") =>
  typeof value === "object" && value !== null && !Array.isArray(value) && Object.values(value).every((v) => typeof v === type);

export function readBackup(text: string): Progress | null {
  try {
    const p: Progress = { ...emptyProgress, ...JSON.parse(text) };
    const valid =
      isRecord(p.wins, "number") &&
      difficulties.every((d) => p.wins[d] >= 0) &&
      isRecord(p.days, "number") &&
      isRecord(p.stickers, "string") &&
      isRecord(p.bought, "number") &&
      typeof p.played === "number" &&
      Array.isArray(p.hidden) &&
      Array.isArray(p.runs) &&
      p.runs.every((r) => difficulties.includes(r.difficulty) && typeof r.seconds === "number" && typeof r.mistakes === "number");
    // Any JSON object would pass on defaults alone, so ask for the one field every save has had.
    return valid && "wins" in JSON.parse(text) ? p : null;
  } catch {
    return null;
  }
}
