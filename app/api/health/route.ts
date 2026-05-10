import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "arihant",
    timestamp: new Date().toISOString(),
  });
}
