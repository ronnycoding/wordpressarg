import { test, expect } from "@playwright/test";

test("register → contact submit → view list → logout (happy path)", async ({
  page,
}) => {
  const email = `e2e_${Date.now()}@test.com`;
  const messageBody = `E2E message ${Date.now()}`;

  // Register — should auto-login and land on the dashboard.
  await page.goto("/register");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("Password123!");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();

  // Submit a contact message.
  await page.goto("/contact");
  await page.getByLabel("Name").fill("E2E User");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Message").fill(messageBody);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText(/your message has been received/i)).toBeVisible();

  // The submission appears in the protected list.
  await page.goto("/dashboard/contacts");
  await expect(page.getByText(messageBody)).toBeVisible();

  // Logout returns to /login.
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/login$/);

  // Protected route now redirects unauthenticated users.
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);
});

test("login rejects invalid credentials with a generic error", async ({
  page,
}) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("nobody@test.com");
  await page.getByLabel("Password").fill("wrong-password-1");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("Invalid email or password")).toBeVisible();
});
