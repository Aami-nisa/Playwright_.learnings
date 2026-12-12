import test, {chromium} from"@playwright/test";

test("Test the placeholder locator functionality:", async ({page}) => {
 //Launch the URL
    await page.goto("https://leafground.com/input.xhtml");
//enter values by Placeholder
    await page.getByPlaceholder("Babu Manickam").fill("Test user");
    await page.getByPlaceholder("Chennai").fill("Test city");




 //delay the execution
 await page.waitForTimeout(5000);   


})