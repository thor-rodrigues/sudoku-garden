"use client";

import { useEffect } from "react";

// iPhone Safari only shows :active pressed states when the page listens for touches.
export default function TouchActive() {
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);
  return null;
}
