import { decorations, flowers } from "@/lib/shop";
import type { Progress } from "@/lib/stickers";

const blooms = ["coral", "yellow", "blue", "pink", "red", "daisy"];

const spots = [
  [10, 30], [24, 10], [38, 33], [52, 13], [66, 29], [80, 9], [93, 32],
  [17, 22], [31, 6], [45, 23], [59, 4], [73, 20], [87, 24], [4, 7],
];

export default function Scene({ progress, className }: { progress: Progress; className: string }) {
  const shown = decorations.filter((d) => d.id in progress.bought && !progress.hidden.includes(d.id));
  // Decorations take the place of the flowers they would cover. The phone garden is twice as wide as tall, hence size / 4.
  const free = spots.filter(([x, y]) => !shown.some((d) => Math.abs(x - d.x) < d.size / 4 + 3 && y > d.y - 14 && y < d.y + d.size / 2));

  return (
    <span aria-hidden="true" className={`relative isolate block overflow-hidden bg-sky-pale [container-type:size] ${className}`}>
      <img src="/art/sun.svg" alt="" className="absolute top-[12%] left-[68%] w-[26cqh]" />
      <span className="absolute inset-x-0 bottom-0 h-7/10 bg-[url(/art/hills.svg)] bg-size-[auto_100%] bg-position-[left_bottom] bg-repeat-x" />
      {free.slice(0, flowers(progress)).map(([x, y], i) => (
        <img
          key={x}
          src={`/art/bloom-${blooms[i % blooms.length]}.svg`}
          alt=""
          className="absolute w-[17cqh] -translate-x-1/2"
          style={{ left: `${x}%`, bottom: `${y}%`, zIndex: 100 - y }}
        />
      ))}
      {shown.map((d) => (
        <img key={d.id} src={d.art} alt="" className="absolute -translate-x-1/2" style={{ left: `${d.x}%`, bottom: `${d.y}%`, width: `${d.size}cqh`, zIndex: 100 - d.y }} />
      ))}
    </span>
  );
}
