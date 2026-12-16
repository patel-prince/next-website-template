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
        background: "#F5F0E8",
        color: "#231F1B",
        fontFamily: "serif",
      }}
    >
      <div style={{ fontSize: 22, letterSpacing: 4, color: "#9C622E" }}>
        CARPENTRY • ROOFING • COPPERWORK
      </div>
      <div style={{ fontSize: 74, fontWeight: 700, marginTop: 16 }}>
        EARTH ON TOP
      </div>
      <div style={{ fontSize: 32, marginTop: 16, color: "#696057" }}>
        Reliable Roofing Solutions for Generations.
      </div>
    </div>,
    { ...size }
  );
}
