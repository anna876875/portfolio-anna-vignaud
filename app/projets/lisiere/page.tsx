import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const html = loadPortfolioHtml("lisiere.html");

export const metadata = {
  title: "Lisière — Stratégie de conversion · Anna Vignaud",
  description: "Étude de cas Lisière : optimisation du tunnel de conversion e-commerce, audit UX et refonte du parcours d'achat.",
};

export default function LisierePage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Prata&family=Fira+Sans:ital,wght@0,400;0,500;0,700;1,400&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <div className="portfolio-page" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
