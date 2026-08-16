import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PlayAR - AR Football Training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 800, display: "flex" }}>
          PlayAR
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 24,
            color: "#bfdbfe",
            display: "flex",
            maxWidth: 900,
          }}
        >
          Bringing Augmented Reality to the Football Field
        </div>
      </div>
    ),
    { ...size }
  );
}
