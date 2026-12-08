const { test, expect } = require('@playwright/test');

test('Drag and Drop Tuesday', async ({ page }) => {

    await page.goto('https://demo.testautomationtv.com/drag-drop');

    const tuesday = page.getByTestId('tuesday');
    const target = page.getByTestId('selected-days');

    await tuesday.evaluate((source) => {
        const dataTransfer = new DataTransfer();

        source.dispatchEvent(new DragEvent('dragstart', {
            bubbles: true,
            dataTransfer
        }));

        const dropTarget = document.querySelector(
            '[data-testid="selected-days"]'
        );

        dropTarget.dispatchEvent(new DragEvent('dragenter', {
            bubbles: true,
            dataTransfer
        }));

        dropTarget.dispatchEvent(new DragEvent('dragover', {
            bubbles: true,
            dataTransfer
        }));

        dropTarget.dispatchEvent(new DragEvent('drop', {
            bubbles: true,
            dataTransfer
        }));

        source.dispatchEvent(new DragEvent('dragend', {
            bubbles: true,
            dataTransfer
        }));
    });

    await expect(target).toContainText('Tuesday');
    await page.waitForTimeout(3000);

});
/*const {test, expect} = require('@playwright/test');
test("Drag and Drop test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/drag-drop")

    const tuesday = page.getByTestId('tuesday');
    const selectedDays = page.getByTestId('selected-days');
    await expect(tuesday).toBeVisible();
    await tuesday.dragTo(selectedDays);
    await expect(selectedDays).toContainText('Tuesday');
    console.log("Tuesday dragged and dropped successfully.");
    await page.waitForTimeout(3000);
})

/*Debug
const { test, expect } = require('@playwright/test');

test('Debug Drag and Drop', async ({ page }) => {

    await page.goto('https://demo.testautomationtv.com/drag-drop');

    // Print all draggable elements
    const draggable = page.locator('[draggable="true"]');

    console.log('Total draggable elements:', await draggable.count());

    console.log('Draggable element names:',
        await draggable.allTextContents()
    );

    // Print Tuesday locator details
    const tuesday = page.getByText('Tuesday', { exact: true });

    console.log('Tuesday count:', await tuesday.count());
    console.log('Tuesday HTML:', await tuesday.evaluate(el => el.outerHTML));
    console.log('Tuesday position:', await tuesday.boundingBox());

    await page.screenshot({
        path: 'dragdrop-debug.png',
        fullPage: true
    });

});
*/