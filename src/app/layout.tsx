import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CineScope",
  description: "CineScope – Discover, search, and save your favorite movies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true} className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-[#0f2027] via-[#2c5364] to-[#232526] min-h-screen`}>
        <nav className="backdrop-blur bg-white/10 border-b border-white/10 shadow-lg rounded-xl mx-auto mt-6 mb-10 max-w-3xl flex justify-center gap-8 py-4 px-8">
          <a href="/" className="text-lg font-semibold text-white hover:text-cyan-400 transition-colors duration-200 relative after:block after:h-0.5 after:bg-cyan-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left">Home</a>
          <a href="/search" className="text-lg font-semibold text-white hover:text-cyan-400 transition-colors duration-200 relative after:block after:h-0.5 after:bg-cyan-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left">Search</a>
          <a href="/favorites" className="text-lg font-semibold text-white hover:text-cyan-400 transition-colors duration-200 relative after:block after:h-0.5 after:bg-cyan-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left">Favorites</a>
          <a href="/watchlist" className="text-lg font-semibold text-white hover:text-cyan-400 transition-colors duration-200 relative after:block after:h-0.5 after:bg-cyan-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left">Watchlist</a>
        </nav>
        <main className="max-w-3xl mx-auto w-full px-4">{children}</main>
      </body>
    </html>
  );
}
