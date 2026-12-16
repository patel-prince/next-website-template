import { ImageResponse } from "next/og";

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
        justifyContent: "center",
        padding: "72px",
        background: "#7B0F23",
        color: "#FFFFFF",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 24, letterSpacing: 4, opacity: 0.9 }}>
        COMMERCIAL & RESIDENTIAL
      </div>
      <div style={{ fontSize: 72, fontWeight: 800, marginTop: 16 }}>
        Leak & Laugh
      </div>
      <div style={{ fontSize: 32, marginTop: 16, opacity: 0.92 }}>
        Plumbing Services, Bathroom Remodeling & Excavation
      </div>
    </div>,
    { ...size }
  );
}
