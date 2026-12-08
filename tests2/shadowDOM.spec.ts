const {test, expect} = require('@playwright/test');
test("Shadow DOM Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios")
    const darkTheme = await page.getByLabel("Dark Theme");
    await expect(darkTheme).toBeEnabled();
    await page.getByLabel("Auto Theme").check();
    await expect (page.getByLabel("Auto Theme")).toBeChecked();
    console.log("Auto Theme is checked:", await page.getByLabel("Auto Theme").isChecked());
    await page.screenshot({ path: 'screenshots/ShadowDOM/01-shadowdom.png', fullPage: true });
    await page.waitForTimeout(2000);

})