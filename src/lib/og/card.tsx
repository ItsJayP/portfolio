import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: dark ink, oversized type, one heat accent — same language as the site. */
export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0c0f",
          color: "#e6ecf1",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 2, color: "#8d97a5", textTransform: "uppercase" }}>
          <span>{eyebrow}</span>
          <span style={{ color: "#ff4d1f" }}>●</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 14 ? 120 : 168, fontWeight: 700, letterSpacing: -8, lineHeight: 0.9 }}>
          {title}
          <span style={{ color: "#ff4d1f" }}>.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8d97a5", borderTop: "1px solid rgba(230,236,241,0.15)", paddingTop: 28 }}>
          <span>{footer}</span>
          <span>Jay Patel — Portfolio</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
