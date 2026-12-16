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
        background: "#141920",
        color: "#FFFFFF",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 24, letterSpacing: 4, color: "#F59E0B" }}>
        EXPERT ROOFING SERVICES
      </div>
      <div style={{ fontSize: 74, fontWeight: 800, marginTop: 16 }}>
        Clearhaven
      </div>
      <div style={{ fontSize: 32, marginTop: 16, color: "#9AA5B5" }}>
        Built to Last. Trusted for Generations.
      </div>
    </div>,
    { ...size }
  );
}
