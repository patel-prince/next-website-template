import { z } from "zod";
import { siteConfig } from "@/data/site";

export const VALID_SERVICE_IDS = [
  ...siteConfig.pricingSection.tiers.map((t) => t.id),
  "commercial",
] as const;

export function isValidServiceId(id: string): boolean {
  return (VALID_SERVICE_IDS as readonly string[]).includes(id);
}

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  serviceId: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || isValidServiceId(val),
      "Selected service tier is not recognized."
    )
    .default(""),
  propertyType: z.enum(["residential", "commercial"]).default("residential"),
  urgency: z.enum(["emergency", "scheduled"]).default("scheduled"),
  preferredDate: z.string().trim().max(30).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please describe the AC issue or site details (min 10 chars).")
    .max(2000),
  website: z.string().optional().default(""),
});

export type BookingPayload = z.infer<typeof bookingSchema>;

export async function dispatchBookingNotification(
  payload: Omit<BookingPayload, "website">
): Promise<void> {
  const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL?.trim() || "dispatch@coolfix.example";
  const toEmail =
    process.env.BOOKING_TO_EMAIL?.trim() || "dispatch@coolfix.example";

  const tasks: Promise<unknown>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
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
          subject: `COOLFIX ${payload.urgency.toUpperCase()} Request — ${payload.name}`,
          text: [
            `Name: ${payload.name}`,
            `Email: ${payload.email}`,
            `Phone: ${payload.phone}`,
            `Service: ${payload.serviceId || "General Inquiry"}`,
            `Property: ${payload.propertyType}`,
            `Urgency: ${payload.urgency}`,
            `Preferred Date: ${payload.preferredDate || "ASAP"}`,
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
