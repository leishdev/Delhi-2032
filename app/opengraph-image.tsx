import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Delhi 2032: The Games come to Delhi. Speculative concept, not affiliated with the IOC.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const svg = await readFile(join(process.cwd(), "public/brand/emblem-olympic.svg"));
  const emblem = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#F5F4F1", padding: 56, gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", width: 440, height: 518, borderRadius: 40, background: "#F9AF1C", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={emblem} width={221} height={300} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 20 }}>
          <div style={{ fontSize: 28, color: "#6B675F" }}>23 July – 8 August 2032</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, color: "#1A1712" }}>The Games come to Delhi.</div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: "#6B675F" }}>Fan app, athlete app, Apple Watch, coach iPad and website.</div>
          <div style={{ fontSize: 20, color: "#6B675F", marginTop: 12 }}>Speculative concept, not affiliated with the IOC</div>
        </div>
      </div>
    ),
    size,
  );
}
