const {test,expect } = require('@playwright/test');
test('Product Cart Test',async ({ page }) => {
    await page.goto('https://demo.testautomationtv.com/products')
    await page.getByLabel('Add Portable SSD 1TB to cart').click()
    await page.getByLabel('Add Portable SSD 1TB to cart').click()
    await page.getByLabel('Remove one Portable SSD 1TB from cart').click()
    await page.getByLabel('Add USB-C Charging Hub to cart').click()
    await page.getByLabel('Add Ergonomic Mouse to cart').click()
    const SoldOut = await page.getByLabel('Sold out')
    await expect(SoldOut).toBeVisible()
    console.log('Sold Out is visible')
    await page.getByLabel('View cart contents').click()
    await page.getByLabel('Remove Ergonomic Mouse from cart').click()
    // Handle Clear Cart confirmation dialog
    page.once('dialog', async (dialog) => {
        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());

        await dialog.accept();
    });

    // Click Clear Cart to trigger dialog
    await page.getByText('Clear Cart').click();
    console.log('Cart cleared successfully');
    //await page.locator('#cartModal').getByRole('button', { name: 'Close'}).click();
    //await page.getByTestId('cart-modal').getByRole('button', { name: 'Close' }).click();
    await page.locator('#cartModal button.btn-secondary').click();
    await page.waitForTimeout(3000);


});
