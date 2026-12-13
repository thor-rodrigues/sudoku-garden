import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ines' Sudoku Garden",
    short_name: "Sudoku Garden",
    description: "A little Sudoku garden for Ines",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fbf5e6",
    theme_color: "#fbf5e6",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
