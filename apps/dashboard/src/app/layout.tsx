import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@sensegrid/ui/tokens.css";
import "./globals.css";

/**
 * Geist is loaded via `next/font`, which self-hosts the files and emits them
 * with `font-display: swap` and a preload link. Two consequences worth knowing:
 *
 * 1. No request ever leaves the origin for a font, so there is no CDN in the
 *    critical path and no FOUT caused by a third party being slow.
 * 2. The generated family names are injected as `--font-geist-sans` /
 *    `--font-geist-mono`. We re-point the design system's `--font-sans` /
 *    `--font-mono` tokens at them below, so `font-sans` and `font-mono` in
 *    markup keep working and nothing in packages/ui needs to know that Next
 *    is what supplied the font.
 */
export const metadata: Metadata = {
  title: {
    default: "SenseGrid Console",
    template: "%s · SenseGrid Console",
  },
  description: "Supervisor console for SenseGrid OD Surveyer — traffic survey infrastructure.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
