import { NextResponse } from "next/server";

/** Lightweight uptime / readiness probe for monitors and deploy hooks. */
export function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "tenthproject-web",
      time: new Date().toISOString(),
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
