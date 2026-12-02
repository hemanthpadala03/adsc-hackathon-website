import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} · ${siteConfig.motto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#050a14",
        color: "white",
      }}
    >
      <div style={{ fontSize: 28, color: "#c7ddf2" }}>
        {`${siteConfig.organiser} · ${siteConfig.university}`}
      </div>
      <div style={{ display: "flex", fontSize: 120, marginTop: 24, fontWeight: 700 }}>
        <span>sust</span>
        <span style={{ color: "#4d8dff" }}>AI</span>
        <span>nIT</span>
      </div>
      <div style={{ fontSize: 40, marginTop: 24, color: "#c7ddf2" }}>
        {siteConfig.tagline}
      </div>
      <div
        style={{
          marginTop: 48,
          height: 8,
          width: 240,
          borderRadius: 4,
          background: "linear-gradient(90deg, #2d64ee, #3aa0ff, #19c3b0)",
        }}
      />
    </div>,
    size,
  );
}
