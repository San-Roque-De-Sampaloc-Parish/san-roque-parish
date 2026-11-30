import { test, expect } from "@playwright/test";

test.describe("News topic buttons", () => {
  test("a topic button filters the list to that topic", async ({ page }) => {
    await page.goto("/news");
    const topics = page.getByRole("navigation", { name: "News topics" });
    // The buttons only render when posts span two or more topics.
    test.skip((await topics.count()) === 0, "dataset has fewer than two news topics");
    await expect(topics.getByRole("link", { name: "All" })).toHaveAttribute("aria-current", "page");

    // Pick the first real topic the dataset has, whatever it is.
    const topic = topics.getByRole("link").nth(1);
    const label = (await topic.textContent())!.trim();
    await topic.click();

    await expect(page).toHaveURL(/\/news\?category=/);
    await expect(topics.getByRole("link", { name: label })).toHaveAttribute("aria-current", "page");
    const articles = page.locator("main article");
    expect(await articles.count()).toBeGreaterThan(0);
    for (const article of await articles.all()) {
      await expect(article).toContainText(label);
    }
  });

  test("an unknown topic in the URL shows all news", async ({ page }) => {
    await page.goto("/news?category=toString");
    const topics = page.getByRole("navigation", { name: "News topics" });
    test.skip((await topics.count()) === 0, "dataset has fewer than two news topics");
    await expect(topics.getByRole("link", { name: "All" })).toHaveAttribute("aria-current", "page");
  });
});
