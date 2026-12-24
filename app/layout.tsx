import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import ClientOnly from "./client-only";
import HtmlLang from "./html-lang";
import Music from "./music";
import TouchActive from "./touch-active";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "Ines' Sudoku Garden",
  description: "A little Sudoku garden for Ines",
  appleWebApp: { title: "Sudoku Garden", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#fbf5e6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <TouchActive />
        <Music />
        <ClientOnly>
          <HtmlLang />
        </ClientOnly>
        {children}
      </body>
    </html>
  );
}
