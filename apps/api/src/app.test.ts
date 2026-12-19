import { describe, it, expect, afterEach } from "vitest";
import { buildApp } from "./app.js";

describe("GET /health", () => {
  it("returns status: ok", async () => {
    const app = buildApp({ logger: false });

    const response = await app.inject({
      method: "GET",
      url: "/health",
    });

    expect(response.statusCode).toBe(200);
  });
});
