// @ts-check
import { test, expect } from "@playwright/test";
// test("has title", async ({ page }) => {
//   await page.goto("https://playwright.dev/");
//   await page.waitForTimeout(10000);
//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test("get started link", async ({ page }) => {
//   await page.goto("https://playwright.dev/");

//   // Click the get started link.
//   await page.getByRole("link", { name: "Get started" }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(
//     page.getByRole("heading", { name: "Installation" }),
//   ).toBeVisible();
// });

test("test", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "you@example.com" }).click();
  await page
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page.getByRole("textbox", { name: "••••••••" }).click();
  await page.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.locator("#root")).toContainText("Logged in successfully");
  await page.screenshot({ path: "screenshot.png", fullPage: true });
});
