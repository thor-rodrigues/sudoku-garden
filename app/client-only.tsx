"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

// Screens read the phone's saved game and random puzzles, so rendering them on the server would never match.
export default function ClientOnly({ children }: { children: ReactNode }) {
  return useSyncExternalStore(subscribe, () => true, () => false) ? children : null;
}
