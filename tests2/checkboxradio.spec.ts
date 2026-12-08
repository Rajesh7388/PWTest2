const {test,expect} = require('@playwright/test');
test.skip("Checkbox Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await page.locator("//input[@id='skill-java']").check();
    await expect(page.locator("//input[@id='skill-java']")).toBeChecked();
    console.log("Java Checkbox is Checked:", await page.locator("//input[@id='skill-java']").isChecked());
    await page.locator("//input[@id='skill-typescript']").check();
    await expect(page.locator("//input[@id='skill-typescript']")).toBeChecked();
    console.log("TypeScript Checkbox is Checked:", await page.locator("//input[@id='skill-typescript']").isChecked());
    await page.locator("//input[@id='skill-python']").check();
    await expect(page.locator("//input[@id='skill-python']")).toBeChecked();
    console.log("Python Checkbox is Checked:", await page.locator("//input[@id='skill-python']").isChecked());
    await page.locator("//input[@id='skill-csharp']").check();
    await expect(page.locator("//input[@id='skill-csharp']")).toBeChecked();
    console.log("C# Checkbox is Checked:", await page.locator("//input[@id='skill-csharp']").isChecked());
    await page.screenshot({path: 'screenshots/Checkbox/01-checkbox.png',fullPage: true});
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='skill-python']").uncheck();
    await expect(page.locator("//input[@id='skill-python']")).not.toBeChecked();
    console.log("Python Checkbox is UnChecked:", !(await page.locator("//input[@id='skill-python']").isChecked()));
    await page.screenshot({path: 'screenshots/Checkbox/02-checkbox.png',fullPage: true});
    await page.waitForTimeout(2000);
})
test.skip("Radio Button Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await page.locator("//input[@id='plan-pro']").check();
    await page.screenshot({path: 'screenshots/Radio/01-radio.png',fullPage: true});
})
test.skip("Default state test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await expect(page.locator("//input[@id='newsletter-subscribe']")).toBeChecked();
    console.log("Subscribe to newsletter is checked by default:", await page.locator("//input[@id='newsletter-subscribe']").isChecked());
    await page.screenshot({path: 'screenshots/DefaultState/01-defaultstate.png',fullPage: true});
    await expect(page.locator("//input[@id='notification-email']")).toBeChecked();
    console.log("Notification email is pre-selected:", await page.locator("//input[@id='notification-email']").isChecked());
    await page.screenshot({path: 'screenshots/DefaultState/02-defaultstate.png',fullPage: true});
})
test.skip("Disabled state test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    await expect(page.locator("//input[@id='checkbox-readonly']")).toBeDisabled();
    console.log("Checkbox is disabled:", await page.locator("//input[@id='checkbox-readonly']").isDisabled());
    await expect(page.locator("//input[@id='checkbox-readonly-checked']")).toBeDisabled();
    console.log("Checked checkbox is disabled:", await page.locator("//input[@id='checkbox-readonly-checked']").isDisabled());
    await expect(page.locator("//input[@id='radio-disabled-1']")).toBeDisabled();
    console.log("Radio button is disabled:", await page.locator("//input[@id='radio-disabled-1']").isDisabled());
    await expect(page.locator("//input[@id='radio-disabled-2']")).toBeDisabled();
    console.log("Checked radio button is disabled:", await page.locator("//input[@id='radio-disabled-2']").isDisabled());
    await page.screenshot({path: 'screenshots/DisabledState/01-disabledstate.png',fullPage: true});
})
test("Indeterminate State Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    //const selectall = page.locator("//input[@id='select-all-features']");
    const selectall = page.getByRole('checkbox',{name: 'Select All Features'});
    const darkmode =  page.getByRole('checkbox',{name: 'Dark Mode'})
    const analytics = page.getByRole('checkbox', {name: 'Analytics Dashboard'})
    const apiaccess = page.getByRole('checkbox',{name: 'API Access'})
    const priority = page.getByRole('checkbox',{name: 'Priority Support'})

    await darkmode.check();
    await expect(darkmode).toBeChecked();
    const isIndeterminate = await selectall.evaluate((el) => (el as HTMLInputElement).indeterminate);
    expect(isIndeterminate).toBe(true);
    console.log('Select All checkbox is in Indeterminate state');
    await expect(page.getByText('1/4 selected')).toBeVisible();
    await selectall.check();
    await expect(darkmode).toBeChecked();
    await expect(analytics).toBeChecked();
    await expect(apiaccess).toBeChecked();
    await expect(priority).toBeChecked();
    await expect(page.getByText('4/4 selected')).toBeVisible();
    await analytics.uncheck();
    await expect.poll(async () => {return await selectall.evaluate(
            (el) => (el as HTMLInputElement).indeterminate);}).toBe(true);
    await expect(page.getByText('3/4 selected')).toBeVisible();
})