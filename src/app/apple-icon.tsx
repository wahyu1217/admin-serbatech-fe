import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

function logoDataUri(): string {
  const file = readFileSync(
    join(process.cwd(), "public", "serbatech-logo.png"),
  );
  return `data:image/png;base64,${file.toString("base64")}`;
}

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "white",
        borderRadius: 32,
      }}
    >
      <img
        src={logoDataUri()}
        width={140}
        height={47}
        style={{ objectFit: "contain" }}
        alt="Serbatech"
      />
    </div>,
    { ...size },
  );
}
