import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS aplica sus propias esquinas redondeadas: fondo completo, sin rx.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b2233" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M14 27c6-6 12-6 18 0s12 6 18 0" fill="none" stroke="#2ec4d6" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M14 40c6-6 12-6 18 0s12 6 18 0" fill="none" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
