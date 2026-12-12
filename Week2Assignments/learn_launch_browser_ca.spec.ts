import test, {chromium} from "@playwright/test";

test("Test to verify the browser function", async () => {
    //Launch the browser
    const browser = await chromium.launch();

    //open the context
    const context = await browser.newContext();

    //open the page
    const page = await context.newPage();

    //Load the URL
   await page.goto("https://www.facebook.com/");

});
