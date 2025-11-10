import { test, expect } from "@playwright/test";
import { getLocalUrl } from "./getLocalUrl.js";
import path from "node:path";
const formUrl = getLocalUrl("../pages/registration-form.html", import.meta.url);

test("successful submission:confirmation", async ({ page }) => {
  await page.goto(formUrl);

  // Select session format
  const format = page.locator("#session-format");
  await format.selectOption("deep-dive");
  await expect(format).toHaveValue("deep-dive");
  console.log("Selected session format");

  // Choose topics
  await page.locator("#topic-integrations").check();
  await page.locator("#topic-scaling").check();
  await expect(page.locator("#topic-integrations")).toBeChecked();
  await expect(page.locator("#topic-scaling")).toBeChecked();
  console.log("Checked topics");

  // Uncheck one topic
  await page.locator("#topic-scaling").uncheck();
  await expect(page.locator("#topic-scaling")).not.toBeChecked();
  console.log("Unchecked topic");

  // Choose audience level - Ones is checked can't be unchecked!
  await page.locator("#level-intermediate").check();
  await expect(page.locator("#level-intermediate")).toBeChecked();
  console.log("Selected level");

  // Accept code of conduct
  await page.locator("#code-of-conduct").check();
  await expect(page.locator("#code-of-conduct")).toBeChecked();
  console.log("Accepted code of conduct");

  // Upload a file
  const filePath = path.resolve(
    "lectures/10-advanced-ui-interactions/test-files/file1.txt"
  );

  await page.locator("#materials").setInputFiles(filePath);
  const fileName = await page
    .locator("#materials")
    .evaluate((el) => el.files[0]?.name);
  expect(fileName).toBe("file1.txt");
  console.log("Uploaded a file");

  // Submit form
  await page.locator("#submit-proposal").click();
  console.log("Log submitted");

  // Confirm success page
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("#confirm-files")).toContainText("file1.txt");

  await expect(page.locator("h1")).toContainText(
    "Thank you for your submission!"
  );
  await expect(page.locator("#confirm-format")).toContainText("Deep Dive");
  await expect(page.locator("#confirm-level")).toContainText("Intermediate");
  console.log("Confiramtion verified");
});

test("Negative submission-when required data is missing", async ({ page }) => {
  await page.goto(formUrl);
  console.log("Opened registration form");

  // Choose topic
  await page.locator("#topic-integrations").check();
  await expect(page.locator("#topic-integrations")).toBeChecked();
  console.log("Checked topic only, leaving required fields empty");

  // Set up dialog handler
  page.on("dialog", async (dialog) => {
    console.log("Dialog type:", dialog.type()); // 'alert'
    console.log("Dialog message:", dialog.message()); // 'This is an alert!'

    // Accept the dialog  and click OK
    await dialog.accept();
    console.log(" Alert accepted");
  });

  await page.locator("#submit-proposal").click();
  console.log("Clicked submit button");

  await expect(page.locator("#submit-proposal")).toBeVisible();
  await expect(page).toHaveURL(formUrl);
  console.log("Still on form page ");
});
