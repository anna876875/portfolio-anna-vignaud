import { NextResponse } from "next/server";
import { execSync }     from "child_process";
import path             from "path";
import fs               from "fs";

const FILE = path.join(process.cwd(), "public", "tweaks.json");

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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    fs.writeFileSync(FILE, JSON.stringify(body, null, 2));

    const cwd = process.cwd();
    execSync("git add public/tweaks.json", { cwd });

    const staged = execSync("git status --porcelain public/tweaks.json", { cwd }).toString().trim();
    if (staged) {
      const d     = new Date();
      const stamp = `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1).toString().padStart(2, "0")} ${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
      execSync(`git commit -m "Tweaks ${stamp}"`, { cwd });
      execSync("git push", { cwd });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
