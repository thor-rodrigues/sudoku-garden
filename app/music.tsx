"use client";

import { useEffect } from "react";
import { pauseMusic, playMusic, resumeMusic } from "@/lib/music";

export default function Music() {
  useEffect(() => {
    const onVisibility = () => (document.hidden ? pauseMusic() : resumeMusic());
    document.addEventListener("pointerdown", playMusic, { once: true });
    document.addEventListener("keydown", playMusic, { once: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("pointerdown", playMusic);
      document.removeEventListener("keydown", playMusic);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return null;
}
