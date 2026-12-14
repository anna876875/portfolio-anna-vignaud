import { readFileSync } from "fs";
import { join } from "path";

function processHtml(html: string): string {
  // Extract body content only
  const bodyStart = html.indexOf("<body>");
  const bodyEnd = html.lastIndexOf("</body>");
  if (bodyStart !== -1 && bodyEnd !== -1) {
    html = html.slice(bodyStart + 6, bodyEnd).trim();
  }

  // Anna Vignaud logo
  html = html.replaceAll(
    'href="#" class="d" style="font-size: 26px; color: #000000; text-decoration: none">Anna Vignaud',
    'href="/" class="d" style="font-size: 26px; color: #000000; text-decoration: none">Anna Vignaud',
  );

  // Boîte à outils nav (with aria-current, must come before the without-aria variant)
  html = html.replaceAll(
    'href="#" class="nl" style="color: #000000" aria-current="page">Boîte à outils',
    'href="/boite-a-outils" class="nl" style="color: #000000" aria-current="page">Boîte à outils',
  );
  html = html.replaceAll(
    'href="#" class="nl" style="color: #000000">Boîte à outils',
    'href="/boite-a-outils" class="nl" style="color: #000000">Boîte à outils',
  );

  // Études de cas nav (with aria-current first)
  html = html.replaceAll(
    'href="#" class="nl" style="color: #000000" aria-current="page">Études de cas',
    'href="/" class="nl" style="color: #000000" aria-current="page">Études de cas',
  );
  html = html.replaceAll(
    'href="#" class="nl" style="color: #000000">Études de cas',
    'href="/" class="nl" style="color: #000000">Études de cas',
  );

  // À propos
  html = html.replaceAll(
    'href="#" class="nl" style="color: #000000">À propos',
    'href="/about" class="nl" style="color: #000000">À propos',
  );

  // "Retour aux études de cas" back link (distinctive display:inline-flex style)
  html = html.replaceAll(
    'href="#" class="ul" style="display: inline-flex; align-items: center; gap: 8px; color: #000000; font-weight: 700; font-size: 17px">',
    'href="/" class="ul" style="display: inline-flex; align-items: center; gap: 8px; color: #000000; font-weight: 700; font-size: 17px">',
  );

  // Footer — Voir les autres études de cas
  html = html.replaceAll(
    'href="#" class="ul" style="color: #000000; font-weight: 700; font-size: 17px">Voir les autres études de cas',
    'href="/" class="ul" style="color: #000000; font-weight: 700; font-size: 17px">Voir les autres études de cas',
  );

  // Footer — Voir mes études de cas (boîte à outils page)
  html = html.replaceAll(
    'href="#" class="ul" style="color: #000000; font-weight: 700; font-size: 17px">Voir mes études de cas',
    'href="/" class="ul" style="color: #000000; font-weight: 700; font-size: 17px">Voir mes études de cas',
  );

  // CTA button "Me contacter"
  html = html.replaceAll(
    'href="#" class="cta"',
    'href="mailto:vignaudanna87520@gmail.com" class="cta"',
  );

  // Kinéo image paths — relative → absolute
  html = html.replaceAll('src="images/kineo/', 'src="/images/kineo/');

  return html;
}

export function loadPortfolioHtml(filename: string): string {
  const filePath = join(process.cwd(), "data/portfolio", filename);
  return processHtml(readFileSync(filePath, "utf-8"));
}
