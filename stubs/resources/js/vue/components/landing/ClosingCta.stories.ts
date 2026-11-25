import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import ClosingCta from './ClosingCta.vue';

/** The last call to action, on the dark band above the footer. */
const meta = preview.meta({
    component: ClosingCta,
    parameters: {
        layout: 'fullscreen',
        inertia: { auth: { user: null, registration_enabled: true } },
    },
});
export default meta;

/** A visitor: the button signs them up. */
export const Default = meta.story({
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: /Start chatting free/ }),
        ).toHaveAttribute('href', expect.stringContaining('register'));
    },
});
