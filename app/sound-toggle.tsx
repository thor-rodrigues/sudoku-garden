"use client";

import { setMusic, useMusicOn } from "@/lib/music";

export default function SoundToggle({ className = "" }: { className?: string }) {
  const on = useMusicOn();
  return (
    <button
      type="button"
      aria-label="Music"
      aria-pressed={on}
      onClick={() => setMusic(!on)}
      className={`press-md grid size-11 place-items-center rounded-full bg-surface-raised text-ink ${className}`}
    >
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9 H8 L13 5 V19 L8 15 H4z" fill="currentColor" />
        {on ? <path d="M16.5 8.5 a5 5 0 0 1 0 7 M19 6 a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9 L22 14 M22 9 L17 14" />}
      </svg>
    </button>
  );
}
