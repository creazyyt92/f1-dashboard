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

const theme = `
  /* 1. Les réglages principaux */
  :root {
    --fond: #000000;
    --surface: #222222;
    --bordure: #000000;
    --texte: #ffffff;
    --texte-discret: #a0a0ab;
    --accent: #ff0800;
    --arrondi: 8px;
    --largeur: 1000px;
    color-scheme: dark;
  }

    /* 6. Le panneau central */
  main {
    background: #1d1d1d !important; /* fond du panneau */
    color: #ffffff !important;      /* texte */
  }

  main h1,
  main li {
    color: inherit !important;
    border-bottom-color: #6d6d6d !important; /* lignes de séparation */
  }

  main a {
    color: #ff5a52 !important;      /* liens "Voir le classement" */
  }

  /* 2. La page */
  body {
    background: var(--fond);
    color: var(--texte);
    font-family: var(--font-geist-sans), sans-serif;
  }

  /* 3. L'en-tête */
  .site-header {
    background: var(--surface);
    border-top: 4px solid var(--accent);
    border-bottom: 1px solid var(--bordure);
  }

  .site-nav {
    max-width: var(--largeur);
    margin: 0 auto;
    padding: 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
  }

  .site-brand {
    margin-right: auto;
    font-weight: 800;
    font-style: italic;
    text-transform: uppercase;
  }

  .site-brand span {
    color: var(--accent);
  }

  .site-nav a {
    color: var(--texte-discret);
    text-decoration: none;
    text-transform: uppercase;
    font-size: 14px;
    font-weight: 600;
    padding-bottom: 4px;
    border-bottom: 2px solid transparent;
  }

  .site-nav a:hover,
  .site-nav a:focus-visible {
    color: var(--texte);
    border-bottom-color: var(--accent);
  }

  /* 4. Le contenu des pages */
  main {
    width: 100%;
    max-width: var(--largeur);
    margin: 0 auto;
    padding: 32px 16px;
  }

  h1 {
    font-size: 32px;
    font-weight: 800;
    font-style: italic;
    text-transform: uppercase;
    border-left: 6px solid var(--accent);
    padding-left: 12px;
    margin-bottom: 24px;
  }

  /* 5. Les tableaux (classement, calendrier) */
  table {
    width: 100%;
    border-collapse: collapse;
    background: var(--surface);
    border-radius: var(--arrondi);
    overflow: hidden;
  }

  th,
  td {
    padding: 12px 16px;
    text-align: left;
    border-bottom: 1px solid var(--bordure);
  }

  th {
    color: var(--texte-discret);
    font-size: 12px;
    text-transform: uppercase;
  }

  td {
    font-variant-numeric: tabular-nums;
  }

  tbody tr:hover {
    background: var(--bordure);
  }
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <style>{theme}</style>

        <header className="site-header">
          <nav aria-label="Navigation principale" className="site-nav">
            <span className="site-brand">
              <span>F1</span> Dashboard
            </span>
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