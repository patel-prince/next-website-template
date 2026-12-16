import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "../route";

function makeRequest(body: unknown, ip = "127.0.0.1") {
  return new NextRequest("http://localhost:3003/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  it("accepts a valid emergency plumbing booking", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Jordan Lee",
          phone: "+1 800 555 0148",
          serviceId: "leak",
          urgency: "emergency",
        },
        "10.0.1.1"
      )
    );
    const json = (await response.json()) as { ok: boolean; message?: string };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.message).toContain("Emergency dispatch");
  });

  it("rejects short phone number", async () => {
    const response = await POST(
      makeRequest({ name: "Jordan Lee", phone: "123" }, "10.0.1.2")
    );
    const json = (await response.json()) as { ok: boolean; error?: string };
    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
  });

  it("silently accepts honeypot submissions", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Bot",
          phone: "+1 800 555 0000",
          website: "https://spam.example",
        },
        "10.0.1.3"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });
});
