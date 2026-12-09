# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> liveness and PostgreSQL readiness endpoints are healthy
- Location: tests/site.spec.ts:20:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 503
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | const routes = [
  4   |   "/",
  5   |   "/band",
  6   |   "/founder",
  7   |   "/music",
  8   |   "/videos",
  9   |   "/gallery",
  10  |   "/events",
  11  |   "/contact",
  12  |   "/nmor-na-kesu",
  13  |   "/fans-club",
  14  |   "/support",
  15  |   "/privacy",
  16  |   "/terms",
  17  |   "/disclosure",
  18  | ];
  19  | 
  20  | test("liveness and PostgreSQL readiness endpoints are healthy", async ({ request }) => {
  21  |   const live = await request.get("/api/health");
  22  |   expect(live.status()).toBe(200);
  23  |   await expect(live.json()).resolves.toMatchObject({ ok: true, status: "ok" });
  24  | 
  25  |   const ready = await request.get("/api/ready");
> 26  |   expect(ready.status()).toBe(200);
      |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  27  |   await expect(ready.json()).resolves.toMatchObject({ status: "ready", database: "connected" });
  28  | });
  29  | 
  30  | for (const route of routes) {
  31  |   test(`page renders without horizontal overflow: ${route}`, async ({ page }) => {
  32  |     for (const viewportWidth of [320, 390, 768]) {
  33  |       await page.setViewportSize({ width: viewportWidth, height: 844 });
  34  |       const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  35  |       expect(response?.status()).toBe(200);
  36  |       await expect(page.locator("main")).toBeVisible();
  37  |       await expect(page.locator("h1").first()).toBeVisible();
  38  |       const width = await page.evaluate(() => document.documentElement.scrollWidth);
  39  |       expect(width).toBeLessThanOrEqual(viewportWidth);
  40  |     }
  41  |   });
  42  | }
  43  | 
  44  | test("mobile navigation opens, navigates and closes", async ({ page }) => {
  45  |   await page.setViewportSize({ width: 390, height: 844 });
  46  |   await page.goto("/");
  47  |   await page.getByRole("button", { name: "Open menu" }).click();
  48  |   const menu = page.getByRole("dialog", { name: "Site menu" });
  49  |   await expect(menu).toBeVisible();
  50  |   await menu.getByRole("link", { name: "Music" }).click();
  51  |   await expect(page).toHaveURL(/\/music$/);
  52  |   await expect(page.getByRole("dialog", { name: "Site menu" })).toHaveCount(0);
  53  | });
  54  | 
  55  | test("Audiomack track player loads only after play is selected", async ({ page }) => {
  56  |   await page.goto("/music", { waitUntil: "domcontentloaded" });
  57  |   const play = page.locator(".track-play").first();
  58  |   await expect(play).toBeVisible();
  59  |   await play.click();
  60  |   await expect(page.locator('iframe[src*="audiomack.com/embed"]').first()).toBeVisible();
  61  | });
  62  | 
  63  | test("YouTube video loads after the poster is selected", async ({ page }) => {
  64  |   await page.goto("/videos", { waitUntil: "domcontentloaded" });
  65  |   await page.getByRole("button", { name: /Play video:/ }).first().click();
  66  |   await expect(page.locator('iframe[src*="youtube-nocookie.com/embed"]').first()).toBeVisible();
  67  | });
  68  | 
  69  | test("booking enquiry is persisted and acknowledged", async ({ page }) => {
  70  |   await page.goto("/contact");
  71  |   await page.getByLabel("Your name *").fill("CI Booking Test");
  72  |   await page.getByLabel("Email *").fill("ci-booking@example.com");
  73  |   await page.getByLabel("Tell us about the event *").fill("Automated booking form verification.");
  74  |   await page.getByRole("button", { name: "Send enquiry" }).click();
  75  |   await expect(page.getByRole("status")).toContainText("Your enquiry has been saved", { timeout: 10_000 });
  76  | });
  77  | 
  78  | test("fans club application is persisted and acknowledged", async ({ page }) => {
  79  |   await page.goto("/fans-club");
  80  |   await page.getByLabel("Your name *").fill("CI Fans Test");
  81  |   await page.getByLabel("Email *").fill("ci-fans@example.com");
  82  |   await page.getByRole("button", { name: "Join the fans club" }).click();
  83  |   await expect(page.getByRole("status")).toContainText("application has been saved", { timeout: 10_000 });
  84  | });
  85  | 
  86  | test("unknown routes return a branded 404", async ({ page }) => {
  87  |   const response = await page.goto("/this-route-does-not-exist");
  88  |   expect(response?.status()).toBe(404);
  89  |   await expect(page.getByRole("heading", { level: 1 })).toContainText("This page");
  90  | });
  91  | 
  92  | test("private admin inbox requires authentication", async ({ page }) => {
  93  |   const response = await page.goto("/admin");
  94  |   expect(response?.status()).toBe(401);
  95  | });
  96  | 
  97  | test("private admin inbox is accessible with valid credentials", async ({ page }) => {
  98  |   const credentials = Buffer.from("ci-admin:ci-password").toString("base64");
  99  |   await page.setExtraHTTPHeaders({ Authorization: `Basic ${credentials}` });
  100 |   const response = await page.goto("/admin");
  101 |   expect(response?.status()).toBe(200);
  102 |   await expect(page.getByRole("heading", { name: "Enquiry inbox" })).toBeVisible();
  103 | });
  104 | 
  105 | test("security headers and canonical metadata are present", async ({ page }) => {
  106 |   const response = await page.goto("/");
  107 |   expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  108 |   expect(response?.headers()["x-frame-options"]).toBe("DENY");
  109 |   expect(response?.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  110 |   await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\//);
  111 | });
  112 | 
  113 | test("desktop layout fits a standard 1440px viewport", async ({ page }) => {
  114 |   await page.setViewportSize({ width: 1440, height: 900 });
  115 |   await page.goto("/");
  116 |   const width = await page.evaluate(() => document.documentElement.scrollWidth);
  117 |   expect(width).toBeLessThanOrEqual(1440);
  118 | });
  119 | 
```