import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const HTML_FILES: Record<string, string> = {
  "e-commerce": "lisiere.html",
  "lcb-ft":     "lcb-ft.html",
  "paynow":     "paynow.html",
  "kineo":      "kineo.html",
  "calendrier": "lycee-don-bosco.html",
  "pennyjuice": "pennyjuice.html",
  "tool-case":  "boite-a-outils.html",
};

export function hasPortfolioHtml(slug: string): boolean {
  return slug in HTML_FILES;
}

export function PortfolioHtmlPage({ slug }: { slug: string }) {
  const filename = HTML_FILES[slug];
  if (!filename) return null;

  const html = loadPortfolioHtml(filename);
  const fontsUrl =
    slug === "e-commerce"
      ? "https://fonts.googleapis.com/css2?family=Prata&family=Fira+Sans:ital,wght@0,400;0,500;0,700;1,400&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Inter:wght@400;500;600&display=swap"
      : "https://fonts.googleapis.com/css2?family=Prata&family=Fira+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap";

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href={fontsUrl} rel="stylesheet" />
      <div className="portfolio-page" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
