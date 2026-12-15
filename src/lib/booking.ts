import { z } from "zod";
import { isValidPackageId } from "@/lib/quote";

export const TIME_WINDOWS = [
  { id: "morning", label: "Morning (8:00 AM – 12:00 PM)" },
  { id: "afternoon", label: "Afternoon (12:00 PM – 4:00 PM)" },
  { id: "evening", label: "Late Afternoon (4:00 PM – 7:00 PM)" },
] as const;

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number is too long."),
  packageId: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || isValidPackageId(val),
      "Selected package is not recognized."
    )
    .default(""),
  unitType: z.enum(["split", "window", "cassette"]).default("split"),
  units: z.coerce
    .number()
    .int()
    .min(1, "Select at least 1 AC unit.")
    .max(12, "For 13+ units, please request a custom commercial quote.")
    .default(1),
  preferredDate: z.string().trim().max(30).optional().default(""),
  timeWindow: z.enum(["morning", "afternoon", "evening"]).default("morning"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few unit or scheduling details (min 10 chars).")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().optional().default(""),
});

export type BookingPayload = z.infer<typeof bookingSchema>;

export async function dispatchBookingNotification(
  payload: Omit<BookingPayload, "website">,
  estimatedTotal: number
): Promise<void> {
  const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL?.trim() || "bookings@ecobreeze.example";
  const toEmail =
    process.env.BOOKING_TO_EMAIL?.trim() || "hello@ecobreeze.example";

  const tasks: Promise<unknown>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          estimatedTotal,
          submittedAt: new Date().toISOString(),
        }),
      })
    );
  }

  if (resendKey) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.email,
          subject: `New AC Cleaning Booking Request — ${payload.name}`,
          text: [
            `Name: ${payload.name}`,
            `Email: ${payload.email}`,
            `Phone: ${payload.phone}`,
            `Package: ${payload.packageId || "Custom / General"}`,
            `Equipment: ${payload.units} x ${payload.unitType}`,
            `Preferred Date: ${payload.preferredDate || "Flexible"} (${payload.timeWindow})`,
            `Estimated Quote: $${estimatedTotal}`,
            "",
            `Notes:\n${payload.message}`,
          ].join("\n"),
        }),
      })
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}
