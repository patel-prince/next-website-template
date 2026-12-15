import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { resetRateLimitStore } from "@/lib/rate-limit";

function makeRequest(body: unknown, ip = "192.0.2.10") {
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
  name: "Alex Morgan",
  email: "alex@example.com",
  phone: "555-234-5678",
  packageId: "deep-eco",
  unitType: "split",
  units: 2,
  preferredDate: "2026-12-20",
  timeWindow: "morning",
  message: "Two bedroom split units need cleaning before summer.",
  website: "",
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("accepts a valid booking payload and returns estimateTotal", async () => {
    const res = await POST(makeRequest(validPayload));
    const json = (await res.json()) as {
      ok: boolean;
      estimateTotal?: number;
      message?: string;
    };

    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.estimateTotal).toBe(214);
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await POST(makeRequest("{invalid-json"));
    expect(res.status).toBe(400);
  });

  it("rejects invalid email or unknown packageId with 400", async () => {
    const badEmail = await POST(
      makeRequest({ ...validPayload, email: "not-an-email" })
    );
    expect(badEmail.status).toBe(400);

    const badPackage = await POST(
      makeRequest({ ...validPayload, packageId: "fake-tier" })
    );
    expect(badPackage.status).toBe(400);
  });

  it("silently returns 200 when honeypot is populated", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, website: "https://spam.example" })
    );
    const json = (await res.json()) as { ok: boolean; estimateTotal?: number };

    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.estimateTotal).toBeUndefined();
  });

  it("enforces per-IP rate limiting after 5 requests", async () => {
    for (let i = 0; i < 5; i += 1) {
      const okRes = await POST(makeRequest(validPayload, "198.51.100.42"));
      expect(okRes.status).toBe(200);
    }

    const blocked = await POST(makeRequest(validPayload, "198.51.100.42"));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
  });
});
