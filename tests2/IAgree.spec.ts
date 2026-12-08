const { test, expect } = require('@playwright/test');
test("I Agree Trap", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/checkboxes-radios");
    const terms = page.locator("//div[@id='terms-container']");
    const agree = page.getByLabel('I agree to the Terms and Conditions');
    // Verify checkbox is disabled
    await expect(agree).toBeDisabled();
    // Scroll terms container into viewport
    await terms.evaluate((element: HTMLDivElement) => element.scrollIntoView());
    // Scroll terms content to bottom
    await terms.evaluate((element: HTMLDivElement) => {
        element.scrollTop = element.scrollHeight;
    });
    // Verify checkbox becomes enabled
    await expect(agree).toBeEnabled();
    // Check checkbox
    await agree.check();
    await expect(agree).toBeChecked();
    console.log("I agree checkbox is checked:", await agree.isChecked());
    await page.screenshot({ path: 'screenshots/Iagree/01-iagree.png', fullPage: true });
    await page.waitForTimeout(5000);
});