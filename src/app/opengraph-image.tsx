import { ImageResponse } from "next/og";

export const alt = "Scale Logic Studio — Meta Ads Agency";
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
          background: "#0d1220",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "#8fabff", fontWeight: 700 }}>
          Scale Logic Studio
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.1, marginTop: 24, maxWidth: 900 }}>
          Meta ads that bring bookings, orders and visits
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.75)", marginTop: 24, maxWidth: 820 }}>
          Solar, real estate, e-commerce, travel and more. You own everything.
        </div>
      </div>
    ),
    { ...size },
  );
}
