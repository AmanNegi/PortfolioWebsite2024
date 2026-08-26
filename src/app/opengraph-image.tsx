import { DATA } from "@/data/resume";
import fs from "fs";
import { ImageResponse } from "next/og";
import path from "path";

export const alt = `${DATA.name} — ${DATA.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Satori can't resolve a relative src, so the avatar has to be inlined.
  const avatar = fs.readFileSync(path.join(process.cwd(), "public", "me.jpeg"));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090b",
          color: "#fafafa",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders
            this, not the browser; next/image does not work inside ImageResponse. */}
        <img
          src={avatarSrc}
          width={160}
          height={160}
          style={{ borderRadius: "50%", border: "4px solid #27272a" }}
          alt=""
        />
        <div style={{ fontSize: 68, fontWeight: 700, marginTop: 40 }}>
          {DATA.name}
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#a1a1aa",
            marginTop: 20,
            lineHeight: 1.4,
          }}
        >
          {DATA.description}
        </div>
        <div style={{ fontSize: 26, color: "#71717a", marginTop: 40 }}>
          {DATA.url.replace("https://", "")}
        </div>
      </div>
    ),
    size
  );
}
