import { NextResponse } from "next/server";
import { bookingSchema, dispatchBookingNotification } from "@/lib/booking";
import { calculateQuote } from "@/lib/quote";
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
  const limit = checkRateLimit(`booking:${ip}`, 5, 60_000);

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

  // Silent success when honeypot field is filled by automated bots.
  if (website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message:
        "Booking request received! Our dispatch team will confirm your slot shortly.",
    });
  }

  const estimate = calculateQuote({
    packageId: booking.packageId || "essential",
    unitType: booking.unitType,
    units: booking.units,
  });

  await dispatchBookingNotification(booking, estimate.total);

  return NextResponse.json({
    ok: true,
    estimateTotal: booking.packageId ? estimate.total : undefined,
    message:
      "Booking request received! Our dispatch team will confirm your slot shortly.",
  });
}
