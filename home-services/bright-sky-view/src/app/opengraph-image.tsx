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
        background: "#F4F1EA",
        color: "#1A1918",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 24, letterSpacing: 4, color: "#B3542D" }}>
        ROOFING & SKYLIGHTS
      </div>
      <div style={{ fontSize: 74, fontWeight: 800, marginTop: 16 }}>
        BRIGHT SKY VIEW
      </div>
      <div style={{ fontSize: 32, marginTop: 16, color: "#5C574F" }}>
        Solid from the top. Expert roofing & lasting protection.
      </div>
    </div>,
    { ...size }
  );
}
