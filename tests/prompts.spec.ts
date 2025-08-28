import dotenv, { configDotenv } from "dotenv";
dotenv.config();
configDotenv();

import { expect, Page, test } from "@playwright/test";
import path from "path";
const frontendUrl = process.env.NEXT_PUBLIC_URL;

async function uploadTestImage(page: Page, testId: string) {
  const imagePath = path.resolve(__dirname, `../public/pexelsFashion.jpg`);
  const input = page.getByTestId(testId);

  await input.waitFor();

  await input.setInputFiles(imagePath);
}
test.describe("test main page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(frontendUrl!);
  });
  test("should have a title", async ({ page }) => {
    page.getByTitle("Fashion AI Studio - Next.js");
  });
  test("should have a sidebar", async ({ page }) => {
    await page.getByRole("navigation").isVisible();
  });
  test("should have a form", async ({ page }) => {
    await page.getByRole("form").isVisible();
  });
});

test.describe("test sidebar", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(frontendUrl!);
  });
  test("should have a light mode button", async ({ page }) => {
    await page.getByRole("menu").click();
    await page.getByText("Light").click();
  });
  test("should have a dark mode button", async ({ page }) => {
    await page.getByRole("menu").click();
    await page.getByText("Dark").click();
  });
});

test.describe("test prompt form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(frontendUrl!);
  });
  test("should have an image upload button", async ({ page }) => {
    await page.getByTestId("image-upload-input").isVisible();
  });
  test("should have a select model dropdown", async ({ page }) => {
    await page.getByTestId("model-select").isVisible();
  });
  test("should have a submit button", async ({ page }) => {
    await page.getByTestId("generate-button").isVisible();
  });
  test("should send a prompt to the backend", async ({ page }) => {
    await page.getByTestId("prompt-textarea").fill("test prompt");
    await uploadTestImage(page, "image-upload-input");
    await page.getByTestId("style-select").click();
    await page.getByTestId("style-option-Editorial").click();
    await page.getByTestId("generate-button").click();
    expect(await page.getByTestId("history-item").isVisible());
  });
});
