import ClientOnly from "./client-only";
import Title from "./title";

export default function Page() {
  return (
    <ClientOnly>
      <Title />
    </ClientOnly>
  );
}
