import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { resetRateLimitStore } from "@/lib/rate-limit";

function makeRequest(body: unknown, ip = "192.0.2.20") {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validPayload = {
  name: "Jordan Blake",
  email: "jordan@example.com",
  phone: "555-890-4420",
  serviceId: "standard-repair",
  propertyType: "residential",
  urgency: "emergency",
  preferredDate: "2026-12-20",
  message: "Split AC unit showing E4 error code and warm air from vents.",
  website: "",
};

describe("COOLFIX POST /api/contact", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("accepts a valid emergency repair payload", async () => {
    const res = await POST(makeRequest(validPayload));
    const json = (await res.json()) as { ok: boolean; message?: string };

    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.message).toContain("Emergency");
  });

  it("rejects malformed JSON and invalid serviceId", async () => {
    const badJson = await POST(makeRequest("{broken"));
    expect(badJson.status).toBe(400);

    const badService = await POST(
      makeRequest({ ...validPayload, serviceId: "unknown-service" })
    );
    expect(badService.status).toBe(400);
  });

  it("handles honeypot silently and rate-limits after 5 requests", async () => {
    const botRes = await POST(
      makeRequest({ ...validPayload, website: "https://bot.example" })
    );
    expect(botRes.status).toBe(200);

    resetRateLimitStore();
    for (let i = 0; i < 5; i += 1) {
      const okRes = await POST(makeRequest(validPayload, "198.51.100.88"));
      expect(okRes.status).toBe(200);
    }

    const blocked = await POST(makeRequest(validPayload, "198.51.100.88"));
    expect(blocked.status).toBe(429);
  });
});
