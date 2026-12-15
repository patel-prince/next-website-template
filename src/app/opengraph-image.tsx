import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.hero.title}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          "linear-gradient(135deg, #eaf6ef 0%, #ffffff 55%, #c2ede0 100%)",
        color: "#1e293b",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "52px",
            height: "52px",
            borderRadius: "14px",
            background: "#268a4d",
            color: "#ffffff",
            fontSize: "28px",
            fontWeight: 700,
          }}
        >
          E
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "30px",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          {siteConfig.name}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          maxWidth: "880px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: "999px",
            background: "#ffffff",
            border: "1px solid #cce3d4",
            color: "#268a4d",
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          {siteConfig.hero.badge}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {siteConfig.hero.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "28px",
            color: "#52635a",
          }}
        >
          {siteConfig.hero.subtitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
          fontSize: "20px",
          fontWeight: 600,
          color: "#1b6d65",
        }}
      >
        {siteConfig.hero.highlights.map((item) => (
          <div key={item} style={{ display: "flex" }}>
            • {item}
          </div>
        ))}
      </div>
    </div>,
    { ...size }
  );
}
