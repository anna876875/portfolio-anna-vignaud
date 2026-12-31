import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import { PageTransition } from "@/components/ui/PageTransition";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { SiteHeader } from "@/components/ui/SiteHeader";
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

export const viewport: Viewport = {
  colorScheme: "light",
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://annavignaud.fr";
const DESC = "Product designer UX/UI depuis 3 ans — interfaces de paiement, audit RGAA, conversion. Figma · React · Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Anna Vignaud · Product Designer UX/UI",
  description: DESC,
  authors: [{ name: "Anna Vignaud" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anna Vignaud · Product Designer UX/UI",
    description: DESC,
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Anna Vignaud · Product Designer UX/UI",
    description: DESC,
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#anna`,
      name: "Anna Vignaud",
      jobTitle: "Product Designer UX/UI",
      url: SITE_URL,
      sameAs: ["https://www.linkedin.com/in/anna-vignaud-559367208"],
      knowsAbout: ["UX Design", "UI Design", "Figma", "React", "Accessibilité RGAA", "Interfaces de paiement"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Anna Vignaud · Product Designer UX/UI",
      description: DESC,
      author: { "@id": `${SITE_URL}/#anna` },
      inLanguage: "fr-FR",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`h-full ${inter.variable} ${caveat.variable}`} style={{ colorScheme: "light", backgroundColor: "#ffffff" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body className="min-h-full flex flex-col antialiased" style={{ backgroundColor: "#ffffff", color: "#000000", colorScheme: "light", overflow: "hidden" }}>
        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        <LanguageProvider>
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
        </LanguageProvider>
      </body>
    </html>
  );
}
