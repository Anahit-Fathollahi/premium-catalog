import { expect, test } from "@playwright/test";

test("homepage renders the collection", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Good things, well chosen." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The collection" })).toBeVisible();
});

test("search can be submitted", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("textbox", { name: "Search products" }).fill("phone");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/q=phone/);
});
