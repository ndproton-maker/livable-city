import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nayan's Pilot Project - Livability Index",
  description: "Discover and compare the most livable cities around the world based on quality of life, cost of living, safety, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-slate-900 text-white">
          <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
              Nayan's Pilot Project - Livability Index
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-slate-300 transition">
                Rankings
              </Link>
              <Link href="/compare" className="hover:text-slate-300 transition">
                Compare
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-slate-100 py-6 text-center text-slate-600">
          <p>Data provided by Numbeo - Liveability Index Platform</p>
        </footer>
      </body>
    </html>
  );
}
