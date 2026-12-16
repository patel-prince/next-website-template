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
        backgroundColor: "#425426",
        color: "#f8f4ec",
        padding: "64px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "9999px",
            backgroundColor: "#ede4d3",
          }}
        />
        <span style={{ fontSize: 32, fontWeight: 800 }}>
          {siteConfig.name} · {siteConfig.subtitle}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <span style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>
          {`${siteConfig.hero.headlineTop} ${siteConfig.hero.headlineAccent}`}
        </span>
        <span style={{ fontSize: 28, color: "#e6dbc7" }}>
          {siteConfig.tagline}
        </span>
      </div>

      <div style={{ display: "flex", fontSize: 22, color: "#ede4d3" }}>
        {`${siteConfig.serviceHours} · ${siteConfig.phone}`}
      </div>
    </div>,
    { ...size }
  );
}
