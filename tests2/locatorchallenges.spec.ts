const {test, expect} = require('@playwright/test');
test.skip("Locator Challenges Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await page.getByLabel("Receive product updates").check();
    console.log("Receive product updates is checked:", await page.getByLabel("Receive product updates").isChecked());
    await page.getByLabel("Receive promotional offers").check();
    console.log("Receive promotional offers is checked:", await page.getByLabel("Receive promotional offers").isChecked());
})
test.skip("Hidden Inputs test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    /*
    const checkbox1 = page.getByLabel("Custom styled checkbox #1");
    await checkbox1.check({ force: true });
    await expect(checkbox1).toBeChecked();
    console.log("Checkbox 1 checked:", await checkbox1.isChecked());*/

    await page.getByLabel("Custom styled checkbox #1").check({ force: true });
    console.log("Custom styled checkbox #1 is checked:", await page.getByLabel("Custom styled checkbox #1").isChecked());

    await page.getByText("Custom styled checkbox #2").click()
    console.log("Custom styled checkbox #2 is checked:", await page.getByText("Custom styled checkbox #2").isChecked());
})
test("Dynamic Interactions", async ({page})=> {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await page.getByLabel("Enable custom shipping address").check()
    const shippingAddress = await page.getByPlaceholder("Enter Shipping address");
    await expect (shippingAddress).toBeVisible();
    await shippingAddress.fill('ABCD')
    await expect(shippingAddress).toHaveValue('ABCD');
    console.log("Shipping address checked");

    await page.getByLabel("Delayed Checkbox 2 (loaded after 2 seconds)").check();
    const delayedCheckbox2 = await page.getByLabel("Delayed Checkbox 2 (loaded after 2 seconds)");
    await expect(delayedCheckbox2).toBeChecked();
    console.log("Delayed checkbox 2 checked:", await delayedCheckbox2.isChecked()); 
    await page.screenshot({ path: 'screenshots/DynamicInteractions/01-dynamicinteractions.png', fullPage: true });
    await page.waitForTimeout(2000);
})