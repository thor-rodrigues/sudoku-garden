import ClientOnly from "../client-only";
import Home from "./home";

export default function Page() {
  return (
    <ClientOnly>
      <Home />
    </ClientOnly>
  );
}
