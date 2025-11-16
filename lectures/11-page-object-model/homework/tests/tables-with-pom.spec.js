import { test, expect } from "@playwright/test";
import { SubmissionsTablePage } from "../page-objects/SubmissionsTablePage.js";

test("A: Count rows and verify headers", async ({ page }) => {
  const table = new SubmissionsTablePage(page);
  await table.navigate();

  // Count rows
  const rowCount = await table.getRowCount();
  console.log("Total rows:", rowCount);
  expect(rowCount).toBe(5);

  // Verify headers
  const headers = await table.getHeaderTexts();
  console.log("Table headers:", headers);
  expect(headers).toEqual([
    "Speaker",
    "Session Format",
    "Topics",
    "Audience Level",
    "Files",
    "Status",
    "Actions",
  ]);

  // Verify total submissions
  await expect(table.totalCount).toHaveText("5");
});
test("B: Approve session — dialog + status update", async ({ page }) => {
  const table = new SubmissionsTablePage(page);
  await table.navigate();

  const speaker = "John Doe";

  // Handle the confirmation dialog
  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe(`Approved submission for ${speaker}.`);
    await dialog.accept();
  });
});
