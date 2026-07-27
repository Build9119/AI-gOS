import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  test("landing page loads for unauthenticated users", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Govern");
    await expect(page).toHaveTitle(/AI-GOS/);
  });

  test("sign-in page loads", async ({ page }) => {
    await page.goto("/auth/signin");
    await expect(page.getByText("Welcome to AI-GOS")).toBeVisible();
    await expect(page.getByText("Continue as Admin")).toBeVisible();
  });

  test("protected route redirects to sign-in", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForURL(/\/auth\/signin/);
    await expect(page.getByText("Welcome to AI-GOS")).toBeVisible();
  });

  test("dev login works end-to-end", async ({ page }) => {
    await page.goto("/auth/signin");
    await page.getByText("Continue as Admin").click();
    await page.waitForURL(/\/dashboard/);
    await expect(page.locator("h1")).toContainText("Executive Dashboard");
  });

  test("can navigate to all sections after login", async ({ page }) => {
    await page.goto("/auth/signin");
    await page.getByText("Continue as Admin").click();
    await page.waitForURL(/\/dashboard/);

    // Visit a few key pages
    await page.goto("/governance");
    await expect(page.locator("h1")).toContainText("Governance");

    await page.goto("/compliance");
    await expect(page.locator("h1")).toContainText("Compliance");

    await page.goto("/security");
    await expect(page.locator("h1")).toContainText("Security");
  });
});
