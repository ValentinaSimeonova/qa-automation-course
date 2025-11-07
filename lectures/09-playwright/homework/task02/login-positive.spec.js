import { test, expect } from "@playwright/test";

test("positive-login: opens a profile page", async ({ page }) => {
  await page.goto("http://training.skillo-bg.com:4300/posts/all");

  await page.locator("#nav-link-login").click();

  await expect(page).toHaveURL(
    "http://training.skillo-bg.com:4300/users/login"
  );

  const signInBtn = page.locator("#sign-in-button");
  await expect(signInBtn).toBeVisible();

  await page.locator("#defaultLoginFormUsername").fill("Victory");
  await page.locator("#defaultLoginFormPassword").fill("Password1234567");
  await signInBtn.click();

  const profileLink = page.locator("#nav-link-profile");
  await expect(profileLink).toBeVisible();
  await profileLink.click();

  await expect(page).toHaveURL(/\/users\/\d+$/);
  const profileHeading = page.locator("h2");
  await expect(profileHeading).toBeVisible();
});
