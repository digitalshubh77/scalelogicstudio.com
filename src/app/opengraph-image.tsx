import { ImageResponse } from "next/og";

export const alt = "Scale Logic Studio — Meta Ads for Solar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0b1524 0%, #152238 55%, #0b1524 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "#34c7b5", fontWeight: 700, letterSpacing: 4, textTransform: "uppercase" }}>
          Scale Logic Studio
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.1, marginTop: 24, maxWidth: 900 }}>
          Meta Ads for Solar Businesses That Book Site Visits
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.75)", marginTop: 24, maxWidth: 820 }}>
          Booked site visits — not junk form fills. One business per area. You own everything.
        </div>
      </div>
    ),
    { ...size },
  );
}
