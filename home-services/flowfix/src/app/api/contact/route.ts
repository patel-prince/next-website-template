import { NextRequest, NextResponse } from "next/server";
import { bookingSchema } from "@/lib/booking";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "anonymous";
  const rate = checkRateLimit(ip, 8, 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const firstError =
      parsed.error.issues[0]?.message ?? "Please check your booking details.";
    return NextResponse.json({ ok: false, error: firstError }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Service request received.",
    });
  }

  const isEmergency = data.urgency === "emergency";
  return NextResponse.json({
    ok: true,
    message: isEmergency
      ? "Emergency dispatch alerted! A licensed plumber will call within 5 minutes."
      : "Plumbing appointment confirmed! Dispatch will text your arrival window.",
  });
}
