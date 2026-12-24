"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { playSound } from "@/lib/music";

export default function StartOnAnyKey({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    function start(e: KeyboardEvent) {
      // Leave Tab and shortcuts alone so keyboard users can still reach the Start button.
      if (e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey || e.key === "Shift") return;
      if (e.target instanceof HTMLSelectElement) return;
      playSound("tap");
      router.push(href);
    }
    window.addEventListener("keydown", start);
    return () => window.removeEventListener("keydown", start);
  }, [router, href]);

  return null;
}
