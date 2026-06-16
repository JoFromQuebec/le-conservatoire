import { ImageResponse } from "next/og";

export const alt = "Le Conservatoire — Musée des automobiles légendaires";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1d1812 0%, #16130f 60%, #0f0c08 100%)",
          color: "#f2e8d5",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            letterSpacing: "8px",
            fontSize: 26,
            color: "#c8962a",
            textTransform: "uppercase",
          }}
        >
          <span style={{ width: 60, height: 2, background: "#c8962a", display: "flex" }} />
          Musée privé · 1930 — 1970
        </div>
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05, marginTop: 28, maxWidth: 980 }}>
          Le Conservatoire
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#b9a886", marginTop: 28, maxWidth: 900 }}>
          Les chefs-d'œuvre roulants — et les légendes — que le monde a presque oubliés.
        </div>
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: 44,
            fontSize: 22,
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#b08d57",
          }}
        >
          Rareté · Élégance · Émotion · Récit
        </div>
      </div>
    ),
    { ...size },
  );
}
