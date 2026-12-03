import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import { PageTransition } from "@/components/ui/PageTransition";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { BackCta } from "@/components/ui/BackCta";
import { TweakProvider } from "@/lib/tweak-context";
import { TweakEditor } from "@/components/ui/TweakEditor";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Anna · Vibe Coder",
  description: "Portfolio d'Anna, vibe coder. Je crée des produits centrés sur l'utilisateur que les gens aiment utiliser.",
  colorScheme: "light",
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
  return (
    <html lang="fr" className={`h-full ${inter.variable} ${caveat.variable}`} style={{ colorScheme: "light", backgroundColor: "#ffffff" }}>
      <body className="min-h-full flex flex-col antialiased" style={{ backgroundColor: "#ffffff", color: "#000000", colorScheme: "light", overflow: "hidden" }}>
        <TweakProvider>
          <LanguageProvider>
            <SiteHeader />
            <BackCta />
            <TweakEditor />
            <PageTransition>{children}</PageTransition>
          </LanguageProvider>
        </TweakProvider>
      </body>
    </html>
  );
}
