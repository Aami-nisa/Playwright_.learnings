
import test, { chromium } from "@playwright/test";

test("Test to verify browser function", async ({ page }) => {

    // Load the URL
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Enter the username
    await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");

    // Enter the password
    // await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
    await page.getByLabel("Password").fill("crmsfa");

    // Click the login button
    await page.getByRole("button", { name: "Login" }).click();

    // Click CRM/SFA link
    await page.getByText("CRM/SFA").click();

    // Click Leads link
    await page.getByText("Leads", { exact: true }).click();

    // Add timeout
    await page.waitForTimeout(5000);

});
