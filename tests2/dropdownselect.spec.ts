const{test, expect} = require('@playwright/test');
test("Dropdown Select Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/lists-dropdowns");
    const city = page.getByPlaceholder("Type to search cities...")
    //await city.scrollIntoViewIfNeeded();
    await city.fill("Tokyo, Japan");
    await expect(city).toHaveValue("Tokyo, Japan");
     await page.screenshot({path: 'screenshots/01-city.png',fullPage: true});
    console.log('Selected City:', await city.inputValue());
    await page.waitForTimeout(2000);
    const dropdown = page.getByLabel("Select your favorite color");
    await dropdown.selectOption("blue");
    await page.screenshot({path: 'screenshots/02-color.png',fullPage: true});
    console.log('Selected Color:', await dropdown.locator("option:checked").textContent());
    await expect(dropdown).toHaveValue("blue");
    await page.waitForTimeout(2000);
    const programmingLanguages= page.getByLabel("Select programming languages");
    await programmingLanguages.selectOption(["javascript", "python", "java"]);
    await expect(programmingLanguages).toHaveValues(["javascript", "python", "java"]);
    await page.screenshot({path: 'screenshots/03-languages.png',fullPage: true});
    await page.waitForTimeout(2000);
    console.log("Selected Languages:",await programmingLanguages.locator("option:checked").allTextContents());
    await page.getByRole('combobox', { name: 'Country' }).click();
    await page.getByRole('option', { name: 'India' }).click();
    await expect(page.getByRole('combobox', { name: 'Country' })).toHaveText('India');
    await page.screenshot({path: 'screenshots/04-country.png',fullPage: true});
    console.log("Selected Country:", await page.getByRole('combobox', { name: 'Country' }).textContent());

});