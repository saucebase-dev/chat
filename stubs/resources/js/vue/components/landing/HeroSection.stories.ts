import { user } from '@/.storybook/page';
import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import HeroSection from './HeroSection.vue';

/**
 * The landing page's hero: the claim, the call to action and the chat itself in a window, over
 * a reply streaming in on a tilted plane.
 */
const meta = preview.meta({
    component: HeroSection,
    parameters: { layout: 'fullscreen' },
});
export default meta;

/** A visitor: the call to action signs them up. */
export const Guest = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: true } },
    },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('heading', { level: 1 }),
        ).toHaveTextContent('An assistant that knows your account');
        await expect(canvas.getByTestId('chat-home-start')).toHaveAttribute(
            'href',
            expect.stringContaining('register'),
        );
    },
});

/** A signed-in user: the call to action opens the chat. */
export const SignedIn = meta.story({
    parameters: { inertia: { auth: { user } } },
    play: async ({ canvas }) => {
        await expect(canvas.getByTestId('chat-home-start')).toHaveAttribute(
            'href',
            expect.stringContaining('chat'),
        );
    },
});
