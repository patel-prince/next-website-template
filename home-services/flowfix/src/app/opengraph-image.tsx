import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0c2633",
        color: "#f8fafc",
        padding: "64px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            backgroundColor: "#0f766e",
          }}
        />
        <span style={{ fontSize: 32, fontWeight: 700 }}>
          {siteConfig.name} · {siteConfig.subtitle}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <span style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>
          {siteConfig.hero.title}
        </span>
        <span style={{ fontSize: 28, color: "#cbd5e1" }}>
          {siteConfig.tagline}
        </span>
      </div>

      <div style={{ display: "flex", fontSize: 22, color: "#5eead4" }}>
        {`${siteConfig.serviceHours} · ${siteConfig.phone}`}
      </div>
    </div>,
    { ...size }
  );
}
