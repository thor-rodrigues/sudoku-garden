"use client";

import { useEffect } from "react";
import { loadSounds, pauseMusic, playMusic, playSound, resumeMusic } from "@/lib/music";

export default function Music() {
  useEffect(() => {
    loadSounds();
    const onVisibility = () => (document.hidden ? pauseMusic() : resumeMusic());
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("a, button") && !e.target.closest("[data-no-tap-sound]")) playSound("tap");
    };
    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", playMusic, { once: true });
    document.addEventListener("keydown", playMusic, { once: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", playMusic);
      document.removeEventListener("keydown", playMusic);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return null;
}
