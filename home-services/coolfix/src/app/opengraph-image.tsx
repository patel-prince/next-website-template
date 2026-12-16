import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.hero.title}`;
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
        padding: "64px",
        background:
          "radial-gradient(circle at 80% 20%, rgba(217, 78, 26, 0.25) 0%, #141414 60%)",
        color: "#fff9f7",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "48px",
            height: "48px",
            borderRadius: "10px",
            background: "#d94e1a",
            color: "#fff9f7",
            fontSize: "24px",
            fontWeight: 700,
          }}
        >
          CF
        </div>
        <div style={{ display: "flex", fontSize: "28px", fontWeight: 700 }}>
          {siteConfig.name}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          maxWidth: "880px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            color: "#ff7b4b",
            fontWeight: 600,
          }}
        >
          {siteConfig.hero.eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          {siteConfig.hero.title}
        </div>
        <div style={{ display: "flex", fontSize: "26px", color: "#9ca3af" }}>
          {siteConfig.hero.description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "36px",
          fontSize: "20px",
          fontWeight: 600,
          color: "#ff7b4b",
        }}
      >
        <div style={{ display: "flex" }}>94% First-Visit Completion</div>
        <div style={{ display: "flex" }}>47 Min Avg Dispatch</div>
        <div style={{ display: "flex" }}>$20M Liability Covered</div>
      </div>
    </div>,
    { ...size }
  );
}
