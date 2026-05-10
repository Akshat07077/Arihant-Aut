import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  body?: string;
  industry?: string;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const body = payload.body?.trim();
  const industry =
    typeof payload.industry === "string" && payload.industry.trim().length > 0
      ? payload.industry.trim()
      : undefined;

  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(body)) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 400 });
  }

  // Replace with Resend, Slack webhook, Prisma, etc.
  if (process.env.NODE_ENV === "development") {
    console.info("[contact]", { name, email, industry, bodyLength: body.length });
  }

  return NextResponse.json({ ok: true });
}
