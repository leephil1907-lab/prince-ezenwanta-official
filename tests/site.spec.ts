import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/band",
  "/founder",
  "/music",
  "/videos",
  "/gallery",
  "/events",
  "/contact",
  "/nmor-na-kesu",
  "/fans-club",
  "/support",
  "/privacy",
  "/terms",
  "/disclosure",
];

test("liveness and PostgreSQL readiness endpoints are healthy", async ({ request }) => {
  const live = await request.get("/api/health");
  expect(live.status()).toBe(200);
  await expect(live.json()).resolves.toMatchObject({ ok: true, status: "ok" });

  // Readiness is intentionally private because it performs a database query.
  // Verify the public response is unauthorized, then use the CI credentials
  // already supplied to the test process to check database connectivity.
  const publicReady = await request.get("/api/ready");
  expect(publicReady.status()).toBe(401);
  await expect(publicReady.json()).resolves.toMatchObject({ status: "unauthorized" });

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  expect(username).toBeTruthy();
  expect(password).toBeTruthy();
  const credentials = Buffer.from(`${username}:${password}`).toString("base64");
  const ready = await request.get("/api/ready", {
    headers: { Authorization: `Basic ${credentials}` },
  });
  expect(ready.status()).toBe(200);
  await expect(ready.json()).resolves.toMatchObject({ status: "ready", database: "connected" });
});

for (const route of routes) {
  test(`page renders without horizontal overflow: ${route}`, async ({ page }) => {
    for (const viewportWidth of [320, 390, 768]) {
      await page.setViewportSize({ width: viewportWidth, height: 844 });
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1").first()).toBeVisible();
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(viewportWidth);
    }
  });
}

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site menu" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Music" }).click();
  await expect(page).toHaveURL(/\/music$/);
  await expect(page.getByRole("dialog", { name: "Site menu" })).toHaveCount(0);
});

test("Audiomack track player loads only after play is selected", async ({ page }) => {
  await page.goto("/music", { waitUntil: "domcontentloaded" });
  const play = page.locator(".track-play").first();
  await expect(play).toBeVisible();
  await play.click();
  await expect(page.locator('iframe[src*="audiomack.com/embed"]').first()).toBeVisible();
});

test("YouTube video loads after the poster is selected", async ({ page }) => {
  await page.goto("/videos", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /Play video:/ }).first().click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed"]').first()).toBeVisible();
});

test("booking enquiry is persisted and acknowledged", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Your name *").fill("CI Booking Test");
  await page.getByLabel("Email *").fill("ci-booking@example.com");
  await page.getByLabel("Tell us about the event *").fill("Automated booking form verification.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("Your enquiry has been saved", { timeout: 10_000 });
});

test("fans club application is persisted and acknowledged", async ({ page }) => {
  await page.goto("/fans-club");
  await page.getByLabel("Your name *").fill("CI Fans Test");
  await page.getByLabel("Email *").fill("ci-fans@example.com");
  await page.getByRole("button", { name: "Join the fans club" }).click();
  await expect(page.getByRole("status")).toContainText("application has been saved", { timeout: 10_000 });
});

test("unknown routes return a branded 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("This page");
});

test("private admin inbox requires authentication", async ({ page }) => {
  const response = await page.goto("/admin");
  expect(response?.status()).toBe(401);
});

test("private admin inbox is accessible with valid credentials", async ({ page }) => {
  const credentials = Buffer.from("ci-admin:ci-password").toString("base64");
  await page.setExtraHTTPHeaders({ Authorization: `Basic ${credentials}` });
  const response = await page.goto("/admin");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Enquiry inbox" })).toBeVisible();
});

test("security headers and canonical metadata are present", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response?.headers()["x-frame-options"]).toBe("DENY");
  expect(response?.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\//);
});

test("desktop layout fits a standard 1440px viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(1440);
});
