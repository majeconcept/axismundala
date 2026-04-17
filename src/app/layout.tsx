import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Axis Mundala — Céline Jentzsch, photographe",
  description:
    "Série photographique de Céline Jentzsch. Axis Mundala : un pont sensible entre le Ciel et la Terre, entre la matière et l'âme.",
  metadataBase: new URL("https://axismundala.majeconcept.com"),
  openGraph: {
    title: "Axis Mundala — Céline Jentzsch",
    description: "Photographie contemplative et spirituelle",
    type: "website",
  },
};

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/cinq-elements/", label: "Cinq Éléments" },
  { href: "/contact/", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${serif.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <header className="sticky top-0 z-50 backdrop-blur-md bg-stone-50/85 border-b border-stone-200">
          <nav className="mx-auto max-w-6xl px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <Link
              href="/"
              className="font-serif text-xl tracking-wide text-center md:text-left"
            >
              Axis Mundala
            </Link>
            <ul className="flex items-center justify-center gap-5 md:gap-8 text-xs md:text-sm font-sans text-stone-700 uppercase tracking-wider">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-stone-900 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200 bg-stone-100 mt-20">
          <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-600 font-sans">
            <p className="font-serif text-lg text-stone-800">Axis Mundala</p>
            <p>© {new Date().getFullYear()} Céline Jentzsch — Tous droits réservés</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
