const drawn = new Set(["with-love", "first-sprout", "busy-bee", "slow-and-steady", "happy-cow", "bunny-hop", "cozy-cat"]);

export default function StickerArt({ id, earned, size, tilt = 0 }: { id: string; earned: boolean; size: number; tilt?: number }) {
  return (
    <img
      src={`/stickers/${id}.${drawn.has(id) ? "webp" : "svg"}`}
      alt=""
      width={size}
      height={size}
      className={earned ? "" : "opacity-40 grayscale"}
      style={{ rotate: `${tilt}deg` }}
    />
  );
}
