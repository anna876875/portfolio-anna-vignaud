import { ImageResponse } from "next/og";
import { PROJECT_TILES, TILE_TYPES } from "@/lib/projects-data";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) return new Response("Not found", { status: 404 });

  const type = TILE_TYPES[tile.id]?.fr ?? tile.desc;

  return new ImageResponse(
    (
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 100px",
          position: "relative",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Grille décorative */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Barre accent gauche */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 6,
            background: "#C93C1A",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", position: "relative", paddingLeft: 20 }}>
          {/* Label */}
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#C93C1A",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 36,
            }}
          >
            {tile.label} · Anna Vignaud
          </div>

          {/* Titre projet */}
          <div
            style={{
              fontSize: 96,
              fontWeight: 200,
              color: "#000000",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              marginBottom: 28,
            }}
          >
            {tile.title}
          </div>

          {/* Type */}
          <div
            style={{
              fontSize: 26,
              fontWeight: 300,
              color: "rgba(0,0,0,0.45)",
              letterSpacing: "-0.01em",
              maxWidth: 760,
              lineHeight: 1.4,
            }}
          >
            {type}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            left: 120,
            bottom: 60,
            fontSize: 13,
            fontWeight: 500,
            color: "rgba(0,0,0,0.3)",
            letterSpacing: "0.08em",
          }}
        >
          Product Designer UX/UI · Portfolio
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
