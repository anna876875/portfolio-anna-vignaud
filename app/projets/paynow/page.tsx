import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const html = loadPortfolioHtml("paynow.html");

export const metadata = {
  title: "PayNow — Refonte du back-office · Anna Vignaud",
  description: "Étude de cas PayNow : refonte du back-office de gestion des paiements, audit UX et redesign.",
};

export default function PaynowPage() {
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
