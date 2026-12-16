import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "../route";

function makeRequest(body: unknown, ip = "127.0.0.1") {
  return new NextRequest("http://localhost:3005/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  it("accepts a valid free quote request", async () => {
    const response = await POST(
      makeRequest(
        {
          name: "Maya Lin",
          phone: "+1 800 555 0172",
          serviceId: "heater",
        },
        "10.0.3.1"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  it("rejects invalid phone number", async () => {
    const response = await POST(
      makeRequest({ name: "Maya Lin", phone: "12" }, "10.0.3.2")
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
          phone: "+1 800 555 0172",
          website: "https://spam.example",
        },
        "10.0.3.3"
      )
    );
    const json = (await response.json()) as { ok: boolean };
    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });
});
