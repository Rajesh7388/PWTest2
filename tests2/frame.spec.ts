const {test,expect} = require('@playwright/test');
test("Frame Test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/payment");
    const frame = page.frameLocator("#payment-frame");
    
    await frame.locator("#card-number").fill("7111111111111111");
    await frame.getByPlaceholder("MM/YY").fill("12/28");
    await frame.locator("#cvv").fill("123");
    
    await frame.getByRole("button", { name: "Pay Now" }).click();
    
    await page.waitForTimeout(2000);
    console.log("Payment Successful");

    const childframe = page.frameLocator("#payment-frame").frameLocator("#child-frame");
    const username = childframe.getByPlaceholder("testuser");
    await username.fill("John Doe");
    await expect(childframe.getByPlaceholder("testuser")).toHaveValue("John Doe");
    console.log("Child Frame Input Value:", await childframe.getByPlaceholder("testuser").inputValue());
    await page.screenshot({path: 'screenshots/01-frame.png',fullPage: true});
})