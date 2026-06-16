import { ImageResponse } from "next/og";
import { getCar } from "@/data/cars";
import { accentColor } from "@/lib/taxonomy";

export const alt = "Le Conservatoire";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function CarOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCar(slug);
  const accent = car ? accentColor(car.accent) : "#c8962a";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: `radial-gradient(120% 100% at 80% 10%, ${accent}33 0%, transparent 55%), linear-gradient(135deg, #1d1812 0%, #16130f 70%)`,
          color: "#f2e8d5",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 24,
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#c8962a",
          }}
        >
          <span style={{ display: "flex", fontStyle: "italic", fontSize: 30 }}>Le Conservatoire</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: "4px", textTransform: "uppercase", color: "#b08d57" }}>
            {car ? `${car.flag}  ${car.maker} · ${car.years}` : "Collection"}
          </div>
          <div style={{ display: "flex", fontSize: 82, lineHeight: 1.04, marginTop: 18, maxWidth: 1040 }}>
            {car ? car.name : "Une légende introuvable"}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", width: 220, height: 4, background: accent }} />
          <div style={{ display: "flex", fontSize: 28, color: "#b9a886", maxWidth: 1000 }}>
            {car ? car.tagline : "1930 — 1970"}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
