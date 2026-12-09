import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { tokens } from "@aurynix/brand";
import { ImageResponse } from "next/og";

/** The preview shown when a link to the app is shared. */

export const alt = "Aurynix Nexus — an AI business assistant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const { light } = tokens.theme;

export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), "public/logo.svg"));
  const mark = `data:image/svg+xml;base64,${svg.toString("base64")}`;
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
          background: light.bg,
          color: light.text,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={mark} alt="" width={112} height={112} />
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>
            Aurynix Nexus
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 36,
            lineHeight: 1.35,
            color: light["text-muted"],
            maxWidth: 960,
          }}
        >
          An AI business assistant for your documents, Gmail and Google
          Calendar — with your approval for every action.
        </div>
        <div style={{ marginTop: 48, fontSize: 26, color: light.accent }}>
          nexus.aurynix.dev
        </div>
      </div>
    ),
    size
  );
}
