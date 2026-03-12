import { test, expect, chromium } from "@playwright/test";
//Login
test("loginsuscess", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "you@example.com" }).click();
  await page
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page.getByRole("textbox", { name: "••••••••" }).click();
  await page.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page
    .locator("div")
    .filter({ hasText: "Logged in successfully" })
    .nth(4)
    .click();
  await page.screenshot({ path: "login.png", fullPage: true });
});

//loginunsuscess
test("loginunsuscess", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "you@example.com" }).click();
  await page
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page.getByRole("textbox", { name: "you@example.com" }).press("Tab");
  await page.getByRole("textbox", { name: "••••••••" }).fill("12345");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page
    .locator("div")
    .filter({ hasText: "Invalid Credentails" })
    .nth(4)
    .click();
  await page.screenshot({ path: "selectedusers.png", fullPage: true });
  await page.waitForTimeout(1000);
});

//SelectedUser
test("selecteduser", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "you@example.com" }).click();
  await page
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page.getByRole("textbox", { name: "you@example.com" }).press("Tab");
  await page.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("button", { name: "swkkkkk Offline" }).click();
  await page.locator("header").filter({ hasText: "swkkkkkOffline" }).click();
  await page.getByText("HELLO13:02YO13:02How are you?").click();
  await page.screenshot({ path: "selectedusers.png", fullPage: true });
  await page.waitForTimeout(1000);
});

//Logout
test("logout", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "you@example.com" }).click();
  await page
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page.getByRole("textbox", { name: "you@example.com" }).press("Tab");
  await page.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("button", { name: "Logout" }).click();
  await page
    .locator("div")
    .filter({ hasText: "Logged Out Successfully" })
    .nth(4)
    .click();
  await page.screenshot({ path: "selectedusers.png", fullPage: true });
  await page.waitForTimeout(1000);
});

//Send and Receive Chat between 2 users
test("sendAndReceiveChat", async () => {
  const browser = await chromium.launch({ channel: "chrome" });

  // Create two separate browser contexts (like two separate browsers)
  const context1 = await browser.newContext();
  const context2 = await browser.newContext();
  const page1 = await context1.newPage();
  const page2 = await context2.newPage();

  const uniqueId = Date.now();
  const messageFromUser1 = `Hello from User1 - ${uniqueId}`;
  const messageFromUser2 = `Hi back from User2 - ${uniqueId}`;

  // --- Login User 1 (swk@gmail.com) ---
  await page1.goto("http://localhost:5173/login");
  await page1
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swk@gmail.com");
  await page1.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page1.getByRole("button", { name: "Sign In" }).click();
  await page1.waitForTimeout(2000);

  // --- Login User 2 (swkkkkk@gmail.com) ---
  await page2.goto("http://localhost:5173/login");
  await page2
    .getByRole("textbox", { name: "you@example.com" })
    .fill("swkkkkk@gmail.com");
  await page2.getByRole("textbox", { name: "••••••••" }).fill("123456");
  await page2.getByRole("button", { name: "Sign In" }).click();
  await page2.waitForTimeout(2000);

  // --- User 1 selects User 2 (swkkkkk) from contacts ---
  const user2Button = page1.getByRole("button").filter({ hasText: "swkkkkk" });
  await user2Button.click();
  await page1.waitForTimeout(1000);

  // --- User 1 sends a message ---
  await page1
    .getByRole("textbox", { name: "Type a message..." })
    .fill(messageFromUser1);
  await page1.locator('button[type="submit"]').click();

  // Verify message appears on User 1's chat
  await expect(page1.locator("p").filter({ hasText: messageFromUser1 })).toBeVisible({
    timeout: 10000,
  });

  await page1.screenshot({ path: "chat_user1_sent.png", fullPage: true });

  // --- User 2 selects User 1 from contacts ---
  const user1Button = page2.getByRole("button").filter({ hasText: "swk" }).first();
  await user1Button.click();
  await page2.waitForTimeout(1000);

  // Verify User 2 receives the message from User 1 in real-time
  await expect(page2.locator("p").filter({ hasText: messageFromUser1 })).toBeVisible({
    timeout: 10000,
  });

  await page2.screenshot({ path: "chat_user2_received.png", fullPage: true });

  // --- User 2 sends a reply ---
  await page2
    .getByRole("textbox", { name: "Type a message..." })
    .fill(messageFromUser2);
  await page2.locator('button[type="submit"]').click();

  // Verify reply appears on User 2's chat
  await expect(page2.locator("p").filter({ hasText: messageFromUser2 })).toBeVisible({
    timeout: 10000,
  });

  await page2.screenshot({ path: "chat_user2_sent.png", fullPage: true });

  // Verify User 1 receives the reply from User 2 in real-time
  await expect(page1.locator("p").filter({ hasText: messageFromUser2 })).toBeVisible({
    timeout: 10000,
  });

  await page1.screenshot({ path: "chat_user1_received.png", fullPage: true });

  // Cleanup
  await context1.close();
  await context2.close();
  await browser.close();
});
