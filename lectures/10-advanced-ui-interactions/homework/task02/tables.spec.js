import { test, expect } from "@playwright/test";
import { getLocalUrl } from "./getLocalUrl.js";

const tablePage = getLocalUrl("../pages/table-page.html", import.meta.url);

test("A:Count the number of rows and verify header text", async ({ page }) => {
  await page.goto(tablePage);
  const rows = page.locator("tbody > tr");
  const rowCount = await rows.count();
  console.log("Total rows:", rowCount);
  expect(rowCount).toBe(5);

  const headers = page.locator("thead th");
  const headerTexts = (await headers.allTextContents()).map((t) => t.trim());
  console.log("Table headers:", headerTexts);

  expect(headerTexts).toEqual([
    "Speaker",
    "Session Format",
    "Topics",
    "Audience Level",
    "Files",
    "Status",
    "Actions",
  ]);

  const totalText = await page.locator("#total-count").textContent();
  const total = totalText.trim();
  console.log("Total submissions:", total);
  expect(total).toBe("5");
});

test("B:Approve Session — alert dialog,status update", async ({ page }) => {
  await page.goto(tablePage);

  const row = page.locator("tbody tr", { hasText: "John Doe" });
  await expect(row).toBeVisible();
});
// B , C
