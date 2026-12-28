import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Anna V. · Product Designer UX/UI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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

        {/* Contenu */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          {/* Eyebrow */}
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#C93C1A",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 40,
            }}
          >
            Portfolio · 2026
          </div>

          {/* Nom */}
          <div
            style={{
              fontSize: 96,
              fontWeight: 200,
              color: "#000000",
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              marginBottom: 20,
            }}
          >
            Anna V.
          </div>

          {/* Titre */}
          <div
            style={{
              fontSize: 36,
              fontWeight: 300,
              color: "#C93C1A",
              letterSpacing: "-0.01em",
              marginBottom: 40,
            }}
          >
            Product Designer UX/UI
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: "rgba(60,60,67,0.65)",
              lineHeight: 1.6,
              maxWidth: 580,
            }}
          >
            Interfaces de paiement · Audit RGAA · Conversion · Figma · React
          </div>

          {/* Tags projets */}
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 48,
            }}
          >
            {["Lisière", "LCB-FT", "PayNow", "Kineo"].map((tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#C93C1A",
                  padding: "6px 16px",
                  borderRadius: 100,
                  border: "1px solid rgba(201,60,26,0.2)",
                  background: "rgba(201,60,26,0.04)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Accent décoratif bas-droite */}
        <div
          style={{
            position: "absolute",
            right: 100,
            bottom: 80,
            fontSize: 13,
            fontWeight: 500,
            color: "rgba(60,60,67,0.35)",
            letterSpacing: "0.06em",
          }}
        >
          Anna Vignaud
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
