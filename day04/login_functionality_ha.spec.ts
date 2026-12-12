import test, {chromium, expect} from "@playwright/test";

test("Verify the valid and Invalid login functionality",async({page}) =>{

    await page.goto("https://login.salesforce.com/?&login=1");

    await expect(page.getByAltText("Salesforce login")).toBeVisible();

    await expect(page.getByLabel("Username")).toBeVisible();

    await expect(page.getByRole("button",{name:"Log In"})).toBeVisible();

    await expect(page.getByLabel("Remember me")).toBeVisible();

    await expect(page.getByText("Forgot Your Password?")).toBeVisible();

    await expect(page.getByText("Use Custom Domain")).toBeVisible();

    await page.getByRole("textbox",{name:"Username"}).fill("aamirunnisa.c80ae44dc5f9@agentforce.com");
    
    await page.waitForTimeout(3000);

    await page.getByRole("button",{name:"Log In"}).click();

    await page.waitForTimeout(3000);

    await expect(page.getByLabel("Password")).toBeVisible();

    await page.getByLabel("Password").fill("Nisaa987!");

    await page.getByRole("button",{name:"Log In"}).click();

    await expect(page.getByText("Verify Your Identity")).toBeVisible();

    await page.waitForTimeout(10000);

    await expect(page.getByRole("button",{name:"Verify"})).toBeVisible();

    await page.getByRole("button",{name:"Verify"}).click();

    await page.waitForTimeout(10000);

    await expect(page.getByText("Welcome")).toBeVisible();

    await page.waitForTimeout(2000);

    await page.getByRole("button",{name:"Sandbox options"}).click();

    await page.getByText("Logout").click();

    await page.waitForTimeout(5000);

    await page.getByRole("textbox",{name:"Username"}).fill("aamirunnisa.c80ae44dc5f9@agentforce.com");

    await page.waitForTimeout(2000);

    await page.getByLabel("Password").fill("Test"); 

    await expect(page.locator("//div[@id='error']")).toBeVisible();

    await page.waitForTimeout(2000);
    



})
