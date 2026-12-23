import ClientOnly from "../client-only";
import Statistics from "./statistics";

export default function StatisticsPage() {
  return (
    <ClientOnly>
      <Statistics />
    </ClientOnly>
  );
}
