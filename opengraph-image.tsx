import { ImageResponse } from "next/og";

export const alt = "FORM / FUTURE — Art is not limited to a canvas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101114",
          padding: "64px 72px",
          color: "#E8E7E1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: "-0.02em", fontWeight: 600 }}>
            FORM<span style={{ color: "#B7F34A", margin: "0 10px" }}>/</span>FUTURE
          </div>
          <div style={{ display: "flex", fontSize: 16, letterSpacing: "0.22em", color: "#92969D" }}>
            ART &amp; DESIGN HOUSE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              fontWeight: 500,
              maxWidth: 1000,
            }}
          >
            ART IS NOT LIMITED
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              fontWeight: 500,
              color: "#B7F34A",
            }}
          >
            TO A CANVAS.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(232,231,225,0.18)",
            paddingTop: 24,
            fontSize: 20,
            letterSpacing: "0.12em",
            color: "#92969D",
          }}
        >
          <div style={{ display: "flex" }}>WEARABLE ART · COLLECTIBLE OBJECTS · FUNCTIONAL DESIGN</div>
          <div style={{ display: "flex", color: "#B7F34A" }}>FORMFUTURE.STUDIO</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
