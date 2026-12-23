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

const sounds = ["tap", "start", "place", "mistake", "erase", "complete", "solved", "lost", "sticker"] as const;
export type Sound = (typeof sounds)[number];

// Decoded ahead of time and played with Web Audio: an <audio> element starts with a noticeable delay.
let context: AudioContext | null = null;
const buffers = new Map<Sound, AudioBuffer>();

export function loadSounds() {
  if (context) return;
  const ctx = (context = new AudioContext());
  for (const name of sounds) {
    fetch(`/sfx/${name}.m4a`)
      .then((file) => file.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .then((buffer) => buffers.set(name, buffer))
      .catch(() => {});
  }
}

export function playSound(name: Sound) {
  const buffer = buffers.get(name);
  if (!musicOn() || !context || !buffer) return;
  // Browsers keep it suspended until a tap, and iPhones suspend it again after a call.
  if (context.state !== "running") context.resume().catch(() => {});
  const source = new AudioBufferSourceNode(context, { buffer });
  source.connect(context.destination);
  source.start();
}
