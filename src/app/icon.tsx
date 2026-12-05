import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

function logoDataUri(): string {
  const file = readFileSync(
    join(process.cwd(), "public", "serbatech-logo.png"),
  );
  return `data:image/png;base64,${file.toString("base64")}`;
}

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "white",
        borderRadius: 7,
      }}
    >
      <img
        src={logoDataUri()}
        width={26}
        height={9}
        style={{ objectFit: "contain" }}
        alt="Serbatech"
      />
    </div>,
    { ...size },
  );
}
