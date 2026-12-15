import { NextResponse } from "next/server";
import path             from "path";
import fs               from "fs";

const FILE         = path.join(process.cwd(), "public", "tweaks.json");
const GITHUB_TOKEN = process.env.GITHUB_TOKEN ?? "";
const GITHUB_REPO  = process.env.GITHUB_REPO  ?? "anna876875/portfolio-anna-vignaud";
const TWEAKS_PATH  = "public/tweaks.json";
const BRANCH       = "main";

const GH_HEADERS = {
  Authorization:          `Bearer ${GITHUB_TOKEN}`,
  Accept:                 "application/vnd.github+json",
  "Content-Type":         "application/json",
  "X-GitHub-Api-Version": "2022-11-28",
};

/* ── GET ───────────────────────────────────────────────────────────────── */
export async function GET() {
  try {
    const data = fs.existsSync(FILE)
      ? JSON.parse(fs.readFileSync(FILE, "utf-8"))
      : { overrides: {}, additions: [] };
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ overrides: {}, additions: [] });
  }
}

/* ── POST ──────────────────────────────────────────────────────────────── */
export async function POST(req: Request) {
  try {
    const body    = await req.json();
    const content = JSON.stringify(body, null, 2);
    const stamp   = (() => {
      const d = new Date();
      const p = (n: number) => n.toString().padStart(2, "0");
      return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
    })();

    /* ── Mode production : GitHub API (Vercel ne permet pas d'écrire sur le FS) ── */
    if (GITHUB_TOKEN && process.env.NODE_ENV === "production") {
      // 1. Récupérer le SHA actuel du fichier (obligatoire pour le PUT)
      let sha: string | undefined;
      const getRes = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${TWEAKS_PATH}?ref=${BRANCH}`,
        { headers: GH_HEADERS, cache: "no-store" }
      );
      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
      }

      // 2. Pousser le nouveau contenu
      const putRes = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${TWEAKS_PATH}`,
        {
          method:  "PUT",
          headers: GH_HEADERS,
          body:    JSON.stringify({
            message: `Tweaks ${stamp}`,
            content: Buffer.from(content).toString("base64"),
            branch:  BRANCH,
            ...(sha ? { sha } : {}),
          }),
        }
      );

      if (putRes.ok) {
        // Maintenir le fichier local en sync (utile en dev, no-op sur Vercel read-only)
        try { fs.writeFileSync(FILE, content); } catch {}
        return NextResponse.json({ ok: true });
      }

      const errJson = await putRes.json().catch(() => ({}));
      return NextResponse.json(
        { ok: false, error: `GitHub API ${putRes.status}: ${JSON.stringify(errJson)}` },
        { status: 500 }
      );
    }

    /* ── Mode développement local : filesystem + git ── */
    fs.writeFileSync(FILE, content);

    try {
      const { execSync } = await import("child_process");
      const cwd  = process.cwd();
      const opts = { cwd, stdio: "pipe" as const };

      execSync("git add public/tweaks.json", opts);
      const staged = execSync("git status --porcelain public/tweaks.json", opts).toString().trim();

      if (staged) {
        execSync(`git commit -m "Tweaks ${stamp}"`, opts);

        // Mettre à jour la ref remote avant de pousser
        // (évite le rejet fast-forward quand le code a été poussé entre-temps)
        try {
          execSync("git fetch origin main", opts);
          execSync("git rebase origin/main", opts);
        } catch {
          // si le rebase échoue, on tente le push quand même
        }

        execSync("git push origin main", opts);
      }
    } catch {
      // git indisponible ou conflit non résolvable — tweaks.json écrit sur le disque
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
