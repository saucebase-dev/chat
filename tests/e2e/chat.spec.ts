import { expect, test } from '@e2e/fixtures';

// What the template changes about ai-chat, not how it looks: adopters restyle it freely.
test.describe('Chat template', () => {
    test('signing in lands on the chat, with the list in the app sidebar', async ({
        page,
        credentials,
        loginAs,
    }) => {
        await loginAs(credentials.user);
        await page.goto('/dashboard');

        await expect(page).toHaveURL(/\/chat$/);
        await expect(
            page.locator('[data-sidebar="content"]').getByTestId('new-chat'),
        ).toBeVisible();
        // ai-chat's own panel is for apps where the chat is one feature among others.
        await expect(page.getByTestId('chat-panel')).toHaveCount(0);
    });
});
