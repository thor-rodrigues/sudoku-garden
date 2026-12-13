import { useSyncExternalStore } from "react";

export const THEME = "/audio/theme.mp3";

let audio: HTMLAudioElement | null = null;
let started = false;
const listeners = new Set<() => void>();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export function musicOn() {
  try {
    return localStorage.getItem("music") !== "off";
  } catch {
    return true;
  }
}

function player() {
  audio ??= Object.assign(new Audio(THEME), { loop: true, volume: 0.6 });
  return audio;
}

// iPhones only allow sound to start inside a tap, so call this from a tap handler.
export function playMusic() {
  if (!musicOn()) return;
  started = true;
  player().play().catch(() => {});
}

export function pauseMusic() {
  audio?.pause();
}

export const resumeMusic = () => started && playMusic();

export function setMusic(on: boolean) {
  try {
    localStorage.setItem("music", on ? "on" : "off");
  } catch {}
  if (on) playMusic();
  else pauseMusic();
  listeners.forEach((notify) => notify());
}

export const useMusicOn = () => useSyncExternalStore(subscribe, musicOn, () => true);

export type Sound = "place" | "mistake" | "erase" | "complete" | "solved" | "sticker";

const sounds = new Map<Sound, HTMLAudioElement>();

// A missing file just fails to play, so sounds start working as soon as their file is added.
export function playSound(name: Sound) {
  if (!musicOn()) return;
  let sound = sounds.get(name);
  if (!sound) sounds.set(name, (sound = new Audio(`/sfx/${name}.mp3`)));
  sound.currentTime = 0;
  sound.play().catch(() => {});
}
