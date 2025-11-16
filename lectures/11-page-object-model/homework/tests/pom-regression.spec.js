import { test, expect } from "@playwright/test";
import { SessionFormPage } from "../page-objects/SessionFormPage.js";
import { SessionConfirmationPage } from "../page-objects/SessionConfirmationPage.js";
import { SubmissionsTablePage } from "../page-objects/SubmissionsTablePage.js";

test("Submission flow works end-to-end with POM", async ({ page }) => {
  const form = new SessionFormPage(page);
  await form.navigate();

  // topics
  await form.completeSubmission({
    format: "deep-dive",
    topics: ["integrations", "scaling"],
    level: "intermediate",
    files: ["lectures/10-advanced-ui-interactions/test-files/file1.txt"],
  });

  const confirmation = new SessionConfirmationPage(page);

  await expect(confirmation.header).toHaveText(
    "Thank you for your submission!"
  );
  await expect(confirmation.confirmFormat).toContainText("Deep Dive");
  await expect(confirmation.confirmLevel).toHaveText("Intermediate");
  await expect(confirmation.confirmFiles).toContainText("file1.txt");
});
