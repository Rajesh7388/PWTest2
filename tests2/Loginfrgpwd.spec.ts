const {test,expect} = require('@playwright/test');
test ("Forgotten Password link", async ({page}) => 
{
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter?email=&password=#forgotten-password");
    const forgottenPasswordLink = await page.getByTestId("forgotten-password-link");
    await forgottenPasswordLink.click();
/* Debug
console.log('Current URL:', page.url());
console.log('Page title:', await page.title());
console.log('Page content:', await page.locator('body').innerText()); */
// Capture the toast notification
    const toastMessage = page.getByText(
        'Forgotten Password clicked — now assert the URL/hash or visible toast in Playwright.', { exact: true });
    // Verify toast appears
    await expect(toastMessage).toHaveClass(/visible/);

    console.log('Toast message:', await toastMessage.innerText());

    console.log('Toast appeared successfully');

    // Verify visible class is removed automatically
    await expect(toastMessage).not.toHaveClass(/visible/, {
        timeout: 10000
    });

    console.log('Toast disappeared successfully');
})

