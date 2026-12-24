import ClientOnly from "../client-only";
import Shop from "./shop";

export default function ShopPage() {
  return (
    <ClientOnly>
      <Shop />
    </ClientOnly>
  );
}
