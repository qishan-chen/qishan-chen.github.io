import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider, ThemeScript } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qishan Chen | Personal Academic Homepage",
  description:
    "Qishan Chen, mathematics undergraduate at Sun Yat-Sen University. Research interests and study notes in theoretical computer science and mathematics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <Navbar />
          <main id="main" className="bound">{children}</main>
          <footer className="bound colophon">
            <span>© {new Date().getFullYear()} Qishan Chen</span>
            <Link href="#main">Back to top ↑</Link>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
