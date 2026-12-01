const { test, expect } = require('@playwright/test');

const FIXTURE = '/e2e/fixtures/console.html';

const ASYNC_EDITOR = 0;
const SYNC_EDITOR = 1;
const THROWING_EDITOR = 2;

const isConsoleRestored = (page) => page.evaluate(() => ['log', 'info', 'warn', 'error']
    .every((name) => console[name] === window.originalConsole[name]));

const run = async (page, index) => {
    const editor = page.locator('.executor').nth(index);
    await editor.locator('.executor-execute-button').click();
    return editor.locator('.executor-result-console');
};

test.describe('console capture', () => {
    test('restores the global console after running the code', async ({ page }) => {
        await page.goto(FIXTURE);

        const result = await run(page, SYNC_EDITOR);
        await expect(result).toContainText('sync-b');

        expect(await isConsoleRestored(page)).toBe(true);
    });

    test('restores the global console when the code throws', async ({ page }) => {
        await page.goto(FIXTURE);

        const result = await run(page, THROWING_EDITOR);
        await expect(result).toContainText('before-throw');
        await expect(result.locator('.executor-error')).toContainText('boom');

        expect(await isConsoleRestored(page)).toBe(true);
    });

    test('page logs made after a run do not land in the editor', async ({ page }) => {
        await page.goto(FIXTURE);

        await run(page, SYNC_EDITOR);
        await page.evaluate(() => console.log('from-page'));

        const result = await run(page, SYNC_EDITOR);
        await expect(result).toContainText('sync-b');
        await expect(result).not.toContainText('from-page');
    });

    test('async logs go to the regular console, not to another editor', async ({ page }) => {
        const pageLogs = [];
        page.on('console', (msg) => pageLogs.push(msg.text()));

        await page.goto(FIXTURE);

        const resultA = await run(page, ASYNC_EDITOR);
        await expect(resultA).toContainText('sync-a');

        // Run the second editor before the first one's timer fires.
        await run(page, SYNC_EDITOR);
        await expect.poll(() => pageLogs).toContain('async-a');

        const resultB = await run(page, SYNC_EDITOR);
        await expect(resultB).toContainText('sync-b');
        await expect(resultB).not.toContainText('async-a');
    });
});
