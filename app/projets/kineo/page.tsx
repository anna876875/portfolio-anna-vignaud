import "@/app/portfolio.css";
import { loadPortfolioHtml } from "@/lib/portfolio-html";

const html = loadPortfolioHtml("kineo.html");

export const metadata = {
  title: "Kinéo — Design au service de la santé · Anna Vignaud",
  description: "Étude de cas Kinéo : refonte d'une application mobile de santé, parcours patient et accompagnement médical.",
};

export default function KineoPage() {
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
