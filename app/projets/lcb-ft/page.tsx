import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const html = loadPortfolioHtml("lcb-ft.html");

export const metadata = {
  title: "LCB-FT — Surveillance de la fraude · Anna Vignaud",
  description: "Étude de cas LCB-FT : conception d'un logiciel de conformité et de surveillance des flux financiers.",
};

export default function LcbFtPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Prata&family=Fira+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap"
        rel="stylesheet"
      />
      <div className="portfolio-page" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
