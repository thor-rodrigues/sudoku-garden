import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import "./globals.css";
import Music from "./music";
import TouchActive from "./touch-active";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: "Ines' Sudoku Garden",
  description: "A little Sudoku garden for Ines",
  appleWebApp: { title: "Sudoku Garden", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#dde6ff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${gabarito.variable} ${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <TouchActive />
        <Music />
        {children}
      </body>
    </html>
  );
}
