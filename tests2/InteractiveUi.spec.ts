const {test, expect} = require('@playwright/test');
test("Interactive UI test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/demo/table");
    //Add  user Jane Doe
    await page.locator('#first-name').fill('Jane');
    await page.locator('#last-name').fill('Doe');
    await page.locator('#email').fill('janedoe@example.com');
    await page.locator('//button[@type="submit"]').click();
    const alert = page.locator('.alert-success')
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/User .+ added successfully/);
    console.log("User added successfully.");
    await page.waitForTimeout(3000);

    //Update status Inactive Jane smith
    const updateStatus = await page.getByRole('combobox', { name: 'Update user status for Jane Smith' })
    await updateStatus.selectOption('Inactive');
    const alert2 = page.locator('.alert-success')
    await expect(alert2).toBeVisible();
    await expect(alert2).toContainText(/status updated to .+/);
    console.log("User status updated successfully.");
    await page.waitForTimeout(3000);

    //Delete user Bob Johnson
  
    page.once('dialog', async (dialog) => {
        console.log('Dialog message:', dialog.message());
        await dialog.accept();
    });    
    const deleteUser = await page.getByRole('button', { name: 'Delete user Bob Johnson' })
    await deleteUser.click();
    const alert3 = page.locator('.alert-success')
    await expect(alert3).toBeVisible();
    await expect(alert3).toContainText(/User .+ deleted successfully/);
    console.log("User deleted successfully.");
    await page.waitForTimeout(3000);
})
test("User test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/demo/table");
    const totalUsers = await page.locator('#total-users').innerText();
    console.log("Total users:", totalUsers);
    const activeUsers = await page.locator('#active-users').innerText();
    console.log("Active users:", activeUsers);
    const inactiveUsers = await page.locator('#inactive-users').innerText();
    console.log("Inactive users:", inactiveUsers);
    const pendingUsers = await page.locator('#pending-users').innerText();
    console.log("Pending users:", pendingUsers);
})