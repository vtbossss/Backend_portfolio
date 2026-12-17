import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Static OG image, generated once at build time. Text only, no external assets. */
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
          background: "#0a0a0b",
          color: "#ededef",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 28, color: "#686872" }}>vtbossss.com</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>
            Building software, infrastructure and products.
          </div>
          <div style={{ fontSize: 32, color: "#9b9ba5" }}>
            {`${site.name} · ${site.role}, ${site.company}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
