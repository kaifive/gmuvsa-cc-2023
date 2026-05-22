import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/show-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.title;

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 80,
          backgroundImage:
            "radial-gradient(60% 60% at 18% 38%, rgba(91,160,217,0.45), transparent 70%), radial-gradient(55% 55% at 82% 42%, rgba(76,176,136,0.4), transparent 70%), linear-gradient(180deg, #05060a 0%, #0b0d14 100%)",
          color: "#ece6d3",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 10,
            textTransform: "uppercase",
            color: "#8a857a",
            marginBottom: 24,
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            fontSize: 140,
            fontWeight: 800,
            lineHeight: 1,
            color: "#f4f0e8",
            letterSpacing: -2,
          }}
        >
          {siteConfig.shortTitle}
        </div>
        <div
          style={{
            fontSize: 36,
            letterSpacing: 8,
            textTransform: "uppercase",
            marginTop: 18,
            color: "#d4cfc4",
          }}
        >
          {siteConfig.subtitle}
        </div>
        <div
          style={{
            display: "flex",
            gap: 24,
            marginTop: 56,
            fontSize: 24,
            color: "#5ba0d9",
          }}
        >
          <span>{siteConfig.showDate}</span>
          <span style={{ color: "#3a3a3a" }}>·</span>
          <span style={{ color: "#4cb088" }}>{siteConfig.venue}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
