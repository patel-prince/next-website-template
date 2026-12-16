import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "../route";

function makeRequest(body: unknown, ip = "127.0.0.1") {
  return new NextRequest("http://localhost:3004/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  it("accepts a valid BLUETAP quote request", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Sarah M.",
          phone: "0412 579 872",
          serviceId: "general",
        },
        "10.0.2.1"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  it("rejects invalid phone number", async () => {
    const response = await POST(
      makeRequest({ name: "Sarah M.", phone: "12" }, "10.0.2.2")
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
  });

  it("silently accepts honeypot submissions", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Bot",
          phone: "0412 579 872",
          website: "https://spam.example",
        },
        "10.0.2.3"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });
});
