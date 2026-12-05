import { NextResponse } from "next/server";
import { createChallenge } from "altcha-lib/v1";
import { ALTCHA_ENABLED, ALTCHA_SECRET } from "@/lib/altcha";

export async function GET(): Promise<Response> {
  if (!ALTCHA_ENABLED) {
    return NextResponse.json({ message: "Altcha nonaktif" }, { status: 404 });
  }

  const challenge = await createChallenge({
    hmacKey: ALTCHA_SECRET,
    maxNumber: 100_000,
    expires: new Date(Date.now() + 5 * 60 * 1000),
  });
  return NextResponse.json(challenge);
}
