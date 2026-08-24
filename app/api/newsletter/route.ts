import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email } = await request.json();
  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "Newsletter webhook not configured" }, { status: 503 });
  }
  const upstream = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, source: "nola-dubai-website" }),
  });
  if (!upstream.ok) return NextResponse.json({ error: "Subscription failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
