import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const html = loadPortfolioHtml("boite-a-outils.html");

export const metadata = {
  title: "Boîte à outils UX · Anna Vignaud",
  description: "Ma boîte à outils UX : méthodologie double diamant, outils de découverte, définition, développement et livraison.",
  alternates: { canonical: "/boite-a-outils" },
};

export default function BoiteAOutilsPage() {
  return <div className="portfolio-page" dangerouslySetInnerHTML={{ __html: html }} />;
}
