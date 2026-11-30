import { test, expect } from "@playwright/test";

// React 19 resets a form after its action returns; on a validation error the
// visitor's typing must come back. Invalid input means no email is ever sent.
test.describe("Forms keep what the visitor typed after an error", () => {
  test("contact form", async ({ page }) => {
    await page.goto("/contact");
    await page.fill("#contact-name", "Test Person");
    await page.fill("#contact-email", "not-an-email");
    await page.fill("#contact-subject", "Hello");
    await page.fill("#contact-message", "A long message typed with care.");
    await page.click("button[type=submit]");

    await expect(page.getByText("Please correct the errors below.")).toBeVisible({ timeout: 20000 });
    await expect(page.locator("#contact-name")).toHaveValue("Test Person");
    await expect(page.locator("#contact-email")).toHaveValue("not-an-email");
    await expect(page.locator("#contact-subject")).toHaveValue("Hello");
    await expect(page.locator("#contact-message")).toHaveValue("A long message typed with care.");
  });

  test("prayer request form", async ({ page }) => {
    await page.goto("/prayer-request");
    await page.fill("#prayer-intention", "Please pray for my mother.");
    await page.check("#prayer-contact");
    await page.click("button[type=submit]");

    await expect(page.getByText("Please correct the errors below.")).toBeVisible({ timeout: 20000 });
    await expect(page.locator("#prayer-intention")).toHaveValue("Please pray for my mother.");
    await expect(page.locator("#prayer-contact")).toBeChecked();
  });
});
