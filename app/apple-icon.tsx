import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const svg = await readFile(join(process.cwd(), "app/icon.svg"), "utf8");
  return new ImageResponse(
    <img src={`data:image/svg+xml,${encodeURIComponent(svg)}`} width={180} height={180} alt="" />,
    size,
  );
}
