import { test, expect } from "@playwright/test";
import { SessionFormPage } from "../page-objects/SessionFormPage.js";
import { SessionConfirmationPage } from "../page-objects/SessionConfirmationPage.js";
import path from "node:path";

test("Happy path: successful submission", async ({ page }) => {
  // Arrange
  const formPage = new SessionFormPage(page);
  await formPage.navigate();

  // Act
  await formPage.selectFormat("deep-dive");
  await formPage.setTopics(["integrations", "scaling"], true);
  await formPage.setTopics(["scaling"], false);
  await formPage.selectAudience("intermediate");

  const filePath = path.resolve(
    "lectures/10-advanced-ui-interactions/test-files/file1.txt"
  );
  await formPage.uploadFile(filePath);
  await formPage.acceptCodeOfConduct();
  await formPage.clickSubmit();

  // Assert
  const confirmationPage = new SessionConfirmationPage(page);
  await expect(confirmationPage.header).toHaveText(
    "Thank you for your submission!"
  );
  await expect(confirmationPage.confirmFormat).toContainText("Deep Dive");
  await expect(confirmationPage.confirmLevel).toHaveText("Intermediate");
  await expect(confirmationPage.confirmFiles).toContainText("file1.txt");
});

test("Negative path: missing required data", async ({ page }) => {
  // Arrange
  const formPage = new SessionFormPage(page);
  await formPage.navigate();

  // Act
  // Only select one topic, leave required fields empty
  await formPage.setTopics(["integrations"], true);

  // Handle dialog
  page.once("dialog", async (dialog) => {
    console.log("Dialog message:", dialog.message());
    await dialog.accept();
  });

  await formPage.clickSubmit();

  // Assert: still on form page
  await expect(page).toHaveURL(formPage.url);
  await expect(formPage.submitButton).toBeVisible();
});
