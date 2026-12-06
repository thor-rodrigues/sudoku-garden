import ClientOnly from "../client-only";
import Solved from "./solved";

export default function SolvedPage() {
  return (
    <ClientOnly>
      <Solved />
    </ClientOnly>
  );
}
