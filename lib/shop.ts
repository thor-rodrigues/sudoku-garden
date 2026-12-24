import { totalWins, type Progress } from "./stickers";

type Decoration = {
  id: string;
  name: string;
  price: number;
  art: string;
  // Centre and bottom edge in percent of the garden, width in percent of its height.
  x: number;
  y: number;
  size: number;
};

// Drawn in this order, so things at the back of the garden come first.
export const decorations: Decoration[] = [
  { id: "greenhouse", name: "Greenhouse", price: 100, art: "/decorations/greenhouse.svg", x: 19, y: 40, size: 58 },
  { id: "bench", name: "Bench", price: 15, art: "/decorations/bench.svg", x: 55, y: 46, size: 38 },
  { id: "birdhouse", name: "Birdhouse", price: 15, art: "/decorations/birdhouse.svg", x: 89, y: 42, size: 32 },
  { id: "cow", name: "Cow", price: 50, art: "/stickers/happy-cow.webp", x: 78, y: 20, size: 38 },
  { id: "pond", name: "Pond", price: 30, art: "/decorations/pond.svg", x: 50, y: 10, size: 44 },
  { id: "picnic", name: "Picnic", price: 30, art: "/decorations/picnic.svg", x: 28, y: 2, size: 38 },
  { id: "watering-can", name: "Watering can", price: 5, art: "/decorations/watering-can.svg", x: 9, y: 8, size: 28 },
  { id: "mushrooms", name: "Mushrooms", price: 5, art: "/decorations/mushrooms.svg", x: 93, y: 6, size: 24 },
  { id: "cat", name: "Cat", price: 50, art: "/stickers/cozy-cat.webp", x: 69, y: 2, size: 28 },
];

export const flowers = (p: Progress) => Math.max(0, totalWins(p) - Object.values(p.bought).reduce((n, paid) => n + paid, 0));

export function buy(p: Progress, id: string): Progress {
  const item = decorations.find((d) => d.id === id);
  if (!item || id in p.bought || flowers(p) < item.price) return p;
  // Keeps the price paid, so changing a price later never changes the flowers left.
  return { ...p, bought: { ...p.bought, [id]: item.price } };
}

export const toggle = (p: Progress, id: string): Progress => ({
  ...p,
  hidden: p.hidden.includes(id) ? p.hidden.filter((h) => h !== id) : [...p.hidden, id],
});
