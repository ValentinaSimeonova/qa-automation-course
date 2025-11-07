import { test, expect } from "@playwright/test";

test("Invalid credentials: Test-A", async ({ page }) => {
  await page.goto("http://training.skillo-bg.com:4300/users/login");

  await page.locator("#defaultLoginFormUsername").fill("wrong@example.com");
  await page.locator("#defaultLoginFormPassword").fill("badpassword");
  const signInBtn = page.locator("#sign-in-button");
  await signInBtn.click();
  await expect(page).toHaveURL(
    "http://training.skillo-bg.com:4300/users/login"
  );
  await expect(signInBtn).toBeVisible();

  const profileLink = page.locator("#nav-link-profile");
  await expect(profileLink).not.toBeVisible();
});

test("Empty field submission: Test-B", async ({ page }) => {
  await page.goto("http://training.skillo-bg.com:4300/users/login");

  const signInBtn = page.locator("#sign-in-button");
  const profileLink = page.locator("#nav-link-profile");

  try {
    await signInBtn.click({ timeout: 200 });
  } catch (error) {
    console.log("Button can not be clicked, button is disabled.");
  }
  await expect(page).toHaveURL(
    "http://training.skillo-bg.com:4300/users/login"
  );
  await expect(signInBtn).toBeDisabled();
  await expect(profileLink).not.toBeVisible();
});
