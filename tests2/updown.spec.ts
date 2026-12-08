const {test, expect} = require('@playwright/test');
test.skip("upload test", async ({ page }) => {
await page.goto("https://demo.testautomationtv.com/file-demo");
const filePath = '/home/vaithi/PWTest/tests2/Sample.txt';
await page.setInputFiles("#file-input", filePath);
await page.click("#upload-btn");
await expect (page.locator('.alert-success')).toContainText('uploaded successfully');
await page.waitForTimeout(2000);
console.log ("File uploaded successfully");
});
test("download test", async ({ page }) => {
await page.goto("https://demo.testautomationtv.com/file-demo");
const downloadPromise = page.waitForEvent("download");
await page.click("#download-txt")
const download = await downloadPromise;
expect(await download.suggestedFilename()).toBe("sample.txt");
await download.saveAs('/home/vaithi/PWTest/tests2/Download Test/Downloaded_Sample.txt');

const downloadPromise2 = page.waitForEvent("download");
await page.click("#download-csv")
const download2 = await downloadPromise2;
expect(await download2.suggestedFilename()).toBe("test-data.csv");
await download2.saveAs('/home/vaithi/PWTest/tests2/Download Test/Downloaded_test-data.csv');

const downloadPromise3 = page.waitForEvent("download");
await page.click("#download-pdf")
const download3 = await downloadPromise3;
expect(await download3.suggestedFilename()).toBe("empty.pdf");
await download3.saveAs('/home/vaithi/PWTest/tests2/Download Test/Downloaded_empty.pdf');


console.log("Files downloaded successfully");
await page.waitForTimeout(3000);
});