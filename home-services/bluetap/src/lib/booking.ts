import { z } from "zod";

export const VALID_SERVICE_IDS = [
  "general",
  "hot-water",
  "drains",
  "bathroom",
  "roofing",
] as const;

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150)
    .optional()
    .or(z.literal("")),
  serviceId: z.string().trim().max(40).optional().or(z.literal("")),
  suburb: z.string().trim().max(80).optional().or(z.literal("")),
  preferredDate: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  website: z.string().max(200).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function isValidServiceId(value: string | undefined): boolean {
  if (!value) return false;
  return (VALID_SERVICE_IDS as readonly string[]).includes(value);
}
