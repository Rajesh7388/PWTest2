const {test, expect} = require('@playwright/test');
test("Nested Buttons test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/confusing")
    const primaryButton = page.locator('button.btn-primary');
    await primaryButton.click();
    const result = page.getByText('Hello world from main.',{ exact: true });
    await expect(result).toBeVisible();
    await expect(result).toContainText('Hello world from main.');
    console.log("Primary button clicked successfully.");
    await page.waitForTimeout(3000);

    const nestedButton = page.locator('button.btn-info');
    await nestedButton.click();
    const result1 = page.getByText('Hello world from nested.',{ exact: true });
    await expect(result1).toBeVisible();
    await expect(result1).toContainText('Hello world from nested.');
    console.log("Nested button clicked successfully.");
    await page.waitForTimeout(3000);

    const nestedButton2 = page.locator('button.btn-warning');
    await nestedButton2.click();
    const result2 = page.getByText('Hello world from deeply nested.',{ exact: true });
    await expect(result2).toBeVisible();
    await expect(result2).toContainText('Hello world from deeply nested.');
    console.log("Nested button 2 clicked successfully.");
    await page.waitForTimeout(3000);

});
/*

const { test, expect } = require('@playwright/test');

test('Inspect Confusing Buttons', async ({ page }) => {

    await page.goto('https://demo.testautomationtv.com/confusing');

    const buttons = page.locator('button');

    console.log('Total buttons:', await buttons.count());

    console.log('Button names:',
        await buttons.allTextContents()
    );

    console.log('Button details:',
        await buttons.evaluateAll(elements =>
            elements.map(el => ({
                text: el.textContent.trim(),
                id: el.id,
                className: el.className,
                ariaLabel: el.getAttribute('aria-label')
            }))
        )
    );

});
*/