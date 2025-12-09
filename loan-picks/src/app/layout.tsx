import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Loan Picks Dashboard",
  description: "Personalized loan discovery with AI assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          "min-h-screen bg-slate-950 text-slate-50",
        )}
      >
        <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.15),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(99,102,241,0.15),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.12),transparent_26%)]" />
          <div className="absolute inset-0 bg-grid-pattern bg-[size:32px_32px] opacity-10" />
          <div className="relative">
            <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/75 backdrop-blur">
              <div className="container flex items-center justify-between py-4">
                <Link href="/" className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 p-[2px] shadow-lg shadow-sky-500/25">
                    <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
                      <span className="text-sm font-semibold tracking-tight text-white">
                        LP
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                      Loan Picks
                    </p>
                    <p className="text-base font-semibold text-white">
                      Discovery Dashboard
                    </p>
                  </div>
                </Link>
                <nav className="flex items-center gap-6 text-sm text-slate-200">
                  <Link
                    href="/"
                    className="transition hover:text-white hover:underline"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/products"
                    className="transition hover:text-white hover:underline"
                  >
                    All Products
                  </Link>
                  <Link
                    href="https://vercel.com"
                    className="hidden rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/20 sm:inline-flex"
                  >
                    Deploy
                  </Link>
                </nav>
              </div>
            </header>
            <main className="container relative z-10 pb-16 pt-10 lg:pt-12">
              {children}
            </main>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
