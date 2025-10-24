import request from "supertest";
import { describe, expect, it, beforeAll } from "vitest";
import app from "../src/server";

let refreshTokenCookie: string;
let accessToken: string;

describe("Authentication flow", () => {
  beforeAll(async () => {
    // ensure fresh cookies between tests
  });

  it("logs in with seeded credentials", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({
        officeId: "DXB123",
        agentId: "AG-4581",
        password: "test1234"
      })
      .expect(200);

    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user).toMatchObject({ email: "agent@travelstart.com" });

    accessToken = res.body.accessToken;
    const rawCookies = res.headers["set-cookie"];
    const cookies = Array.isArray(rawCookies) ? rawCookies : rawCookies ? [rawCookies] : [];
    refreshTokenCookie = cookies.find((cookie) => cookie.startsWith("refreshToken")) ?? "";
    expect(refreshTokenCookie).toBeTruthy();
  });

  it("refreshes token", async () => {
    const res = await request(app)
      .post("/auth/refresh")
      .set("Cookie", refreshTokenCookie)
      .expect(200);

    expect(res.body.accessToken).toBeDefined();
  });

  it("accesses protected endpoint", async () => {
    const res = await request(app)
      .get("/stats/dashboard")
      .set("Authorization", `Bearer ${accessToken}`)
      .expect(200);

    expect(res.body.todayBookings).toBeDefined();
  });
});
