const {test,expect} = require('@playwright/test');
test.skip("Within Locator test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/within-locator")
    const table = await page.getByRole('table',{name: 'Fruit baskets'})
    const rows = table.locator('tbody tr');
    await expect(rows).toHaveCount(3);
    const thirdCells = page.getByRole('Cell').nth(2).within(rows);
    await expect(thirdCells).toHaveText(['Apple','Banana','Cherry']);
    console.log("Third cells in each row:", await thirdCells.allTextContents());
    await expect(rows).toHaveCount(3);
    const secondCells = page.getByRole('Cell').nth(1).within(rows);
    await expect(secondCells).toHaveText(['Autumn','Summer','Summer']);
    console.log("Second cells in each row:", await secondCells.allTextContents());
});
test.skip("Dialog test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/within-locator")
    const result = page.getByText('Nothing saved yet.');
    await expect(result).toContainText('Nothing saved yet.');
   
    const settingsDialog = page.getByTestId('settings-dialog');
    await settingsDialog.getByRole('button', { name: 'Save' }).click();
    const result1 = await page.getByText('Saved: Settings');
    await expect(result1).toContainText('Saved: Settings');
    console.log("Settings saved successfully.");
    await page.waitForTimeout(3000);
    
    const profileDialog = page.getByTestId('profile-dialog');
    await profileDialog.getByRole('button', { name: 'Save' }).click();
    const result2 = await page.getByText('Saved: Profile');
    await expect(result2).toContainText('Saved: Profile');
    console.log("Profile saved successfully.");
    await page.waitForTimeout(3000);
    
    const billingDialog = page.getByTestId('billing-dialog');
    await billingDialog.getByRole('button', { name: 'Save' }).click();
    const result3 = await page.getByText('Saved: Billing');
    await expect(result3).toContainText('Saved: Billing');
    console.log("Billing saved successfully.");
    await page.waitForTimeout(3000);
});

test("Product within test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/within-locator")
    const status = page.getByText('Cart is empty.');
    await expect(status).toContainText('Cart is empty.');

    const FeaturedProduct1 = page.locator("//ul[@data-testid='featured-list']//span[text()='Product 1']");
    await FeaturedProduct1.locator('..').getByRole('button', { name: 'Add to Cart' }).click();
    const status1 = await page.getByText('Added: Product 1 (Featured)');
    await expect(status1).toContainText('Added: Product 1 (Featured)');
    console.log("FeaturedProduct 1 added to cart successfully.");
    await page.waitForTimeout(3000);

    const ClearanceProduct1 = page.locator("//ul[@data-testid='clearance-list']//span[text()='Product 1']");
    await ClearanceProduct1.locator('..').getByRole('button', { name: 'Add to Cart' }).click();
    const status2 = await page.getByText('Added: Product 1 (Clearance)');
    await expect(status2).toContainText('Added: Product 1 (Clearance)');
    console.log("ClearanceProduct 1 added to cart successfully.");
    await page.waitForTimeout(3000);
    
});