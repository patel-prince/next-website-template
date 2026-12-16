import { NextResponse } from "next/server";
import { bookingSchema, dispatchBookingNotification } from "@/lib/booking";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`coolfix-booking:${ip}`, 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please wait ${limit.retryAfterSeconds}s and try again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = bookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message ?? "Please check your booking details.",
      },
      { status: 400 }
    );
  }

  const { website, ...booking } = parsed.data;

  if (website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Dispatch request received! Our team will confirm shortly.",
    });
  }

  await dispatchBookingNotification(booking);

  return NextResponse.json({
    ok: true,
    message:
      booking.urgency === "emergency"
        ? "Emergency request received! Our nearest technician is being assigned."
        : "Booking request received! Our dispatch team will confirm your window shortly.",
  });
}
