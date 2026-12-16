import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "../route";

function makeRequest(body: unknown, ip = "127.0.0.1") {
  return new NextRequest("http://localhost:3002/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  it("accepts a valid quick appointment request", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Alex Carter",
          phone: "+1 555 234 5678",
          preferredDate: "2026-12-20",
        },
        "10.0.0.1"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  it("rejects missing phone number", async () => {
    const response = await POST(
      makeRequest({ name: "Alex Carter", phone: "12" }, "10.0.0.2")
    );
    const json = (await response.json()) as { ok: boolean; error?: string };
    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBeDefined();
  });

  it("silently accepts honeypot submissions", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Bot User",
          phone: "+1 555 000 0000",
          website: "https://spam.example",
        },
        "10.0.0.3"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });
});
