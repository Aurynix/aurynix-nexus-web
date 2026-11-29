import { ImageResponse } from "next/og";

/** The preview shown when a link to the app is shared. */

export const alt = "Aurynix Nexus — an AI business assistant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same mark as src/app/icon.svg.
const MARK =
  "M16 7 L26 25 H6 Z M16 13.6 L18.4 19.4 H13.6 Z M12.4 22.9 H19.6 L21.2 25 H10.8 Z";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background:
            "radial-gradient(circle at 50% -10%, #2b2470 0%, #0b0b10 55%)",
          color: "#f4f3ff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="112" height="112" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="0.5" y2="1">
                <stop offset="0" stopColor="#8f80ff" />
                <stop offset="1" stopColor="#5f4fd6" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#g)" />
            <path fill="#fff" fillRule="evenodd" d={MARK} />
          </svg>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>
            Aurynix Nexus
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 36,
            lineHeight: 1.35,
            color: "#b9b5dc",
            maxWidth: 960,
          }}
        >
          An AI business assistant for your documents, Gmail and Google
          Calendar — with your approval for every action.
        </div>
        <div style={{ marginTop: 48, fontSize: 26, color: "#8f80ff" }}>
          nexus.aurynix.dev
        </div>
      </div>
    ),
    size
  );
}
