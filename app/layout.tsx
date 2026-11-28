import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swatantra Bharat | Digital Archive of Indian Freedom Fighters",
  description:
    "Explore the stories, sacrifices, and literature of India's freedom fighters across every state and union territory.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1917] font-[family-name:var(--font-jakarta)] antialiased selection:bg-amber-200 selection:text-stone-900">
        {/* Top Tricolour Hairline */}
        <div className="h-1 w-full bg-gradient-to-r from-[#D97706] via-[#FFFDF9] to-[#15803D]" />

        {/* Museum Header */}
        <nav className="sticky top-0 z-50 bg-[#171412]/95 backdrop-blur-md border-b border-stone-800 text-stone-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 group-hover:scale-125 transition-transform" />
              <span className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold tracking-tight">
                <span className="text-amber-400">Swatantra</span>{" "}
                <span className="text-stone-100">Bharat</span>
              </span>
            </Link>

            <div className="flex items-center gap-6 sm:gap-8 text-sm font-medium">
              <Link
                href="/"
                className="text-stone-300 hover:text-amber-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/#states"
                className="text-stone-300 hover:text-amber-400 transition-colors"
              >
                States
              </Link>
              <Link
                href="/fighters"
                className="px-4 py-1.5 rounded-full bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600 hover:text-white transition-all"
              >
                All Fighters
              </Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Archival Footer */}
        <footer className="bg-[#171412] text-stone-400 border-t border-stone-800 py-12 px-4 sm:px-6 mt-20">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-[family-name:var(--font-playfair)] text-lg font-bold text-stone-200">
                Swatantra Bharat Archive
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Preserving the regional voices and untold sacrifices of India’s independence movement (1757–1947).
              </p>
            </div>
            <div className="flex items-center gap-6 text-xs font-medium">
              <Link href="/" className="hover:text-amber-400 transition-colors">
                Overview
              </Link>
              <Link href="/#states" className="hover:text-amber-400 transition-colors">
                State Atlas
              </Link>
              <Link href="/fighters" className="hover:text-amber-400 transition-colors">
                Directory
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}