import type { Metadata } from "next";
import Link from "next/link";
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
  title: "F1 Dashboard",
  description: "Calendrier et classement des pilotes de Formule 1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="site-header">
          <nav
            aria-label="Navigation principale"
            className="site-nav"
          >
            <Link href="/">Accueil</Link>
            <Link href="/calendrier">Calendrier</Link>
            <Link href="/classement">Classement</Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
