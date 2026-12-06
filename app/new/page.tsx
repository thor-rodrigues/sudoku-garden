import ClientOnly from "../client-only";
import Picker from "./picker";

export default function NewGame() {
  return (
    <ClientOnly>
      <Picker />
    </ClientOnly>
  );
}
