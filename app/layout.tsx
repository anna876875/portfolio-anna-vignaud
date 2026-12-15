import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import fs   from "fs";
import path from "path";
import { PageTransition } from "@/components/ui/PageTransition";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { TweakProvider, type TweakStore } from "@/lib/tweak-context";
import { TweakEditor } from "@/components/ui/TweakEditor";
import "./globals.css";

/* Lit tweaks.json sur le serveur — synchrone, disponible dès le premier render.
   Priorité côté client : localStorage > ce SSR data > vide. */
function getServerTweaks(): Partial<TweakStore> {
  try {
    const file = path.join(process.cwd(), "public", "tweaks.json");
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf-8")) as Partial<TweakStore>;
  } catch {}
  return {};
}

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Anna · Vibe Coder",
  description: "Portfolio d'Anna, vibe coder. Je crée des produits centrés sur l'utilisateur que les gens aiment utiliser.",
  openGraph: {
    title: "Anna · Vibe Coder",
    description: "Portfolio d'Anna, vibe coder. UI/UX · React · Figma · 3D.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anna · Vibe Coder",
    description: "Portfolio d'Anna, vibe coder. UI/UX · React · Figma · 3D.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const initialTweaks = getServerTweaks();
  return (
    <html lang="fr" className={`h-full ${inter.variable} ${caveat.variable}`} style={{ colorScheme: "light", backgroundColor: "#ffffff" }}>
      <body className="min-h-full flex flex-col antialiased" style={{ backgroundColor: "#ffffff", color: "#000000", colorScheme: "light", overflow: "hidden" }}>
        <TweakProvider initialData={initialTweaks}>
          <LanguageProvider>
            <SiteHeader />
            <PageTransition>{children}</PageTransition>
            <TweakEditor />
          </LanguageProvider>
        </TweakProvider>
      </body>
    </html>
  );
}
