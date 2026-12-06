import ClientOnly from "../client-only";
import Book from "./book";

export default function StickersPage() {
  return (
    <ClientOnly>
      <Book />
    </ClientOnly>
  );
}
