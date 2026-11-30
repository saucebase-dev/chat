import { user } from '@/.storybook/page';
import preview from '@/.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import Header from './Header';

/**
 * The public site's bar: the logo, the Features menu and the landing page's sections, theme,
 * sign-in or the chat, and "Start chatting free" (sign-up for a guest, the chat for a member).
 *
 * Flat across the top of the page; out of the way while the reader scrolls down; back as a
 * floating island when they scroll up. Below `lg` the links move into a menu.
 */
const meta = preview.meta({
    title: 'Layout/Header',
    component: Header,
    parameters: {
        // Its stories differ only in page props, which one docs page shares.
        docs: { story: { inline: false, iframeHeight: '480px' } },
        layout: 'fullscreen',
    },
    // A page under it, tall enough to scroll, so hiding on scroll can be seen; the frame fits
    // the open mobile menu.
    decorators: [
        (Story) => (
            <>
                <Story />
                <main className="mx-auto min-h-[250vh] max-w-7xl space-y-6 px-6 pt-24 pb-12">
                    <div className="bg-muted h-48 rounded-xl" />
                    <div className="grid gap-6 sm:grid-cols-3">
                        {[1, 2, 3].map((n) => (
                            <div key={n} className="bg-muted h-40 rounded-xl" />
                        ))}
                    </div>
                    <div className="bg-muted h-96 rounded-xl" />
                </main>
            </>
        ),
    ],
});
export default meta;

/** A visitor: sign in, the sections, and the call to action to sign up. */
export const SignedOut = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: true } },
    },
    play: async ({ canvas }) => {
        // below lg it sits in the menu; the test frame is narrower than lg
        await expect(canvas.getByTestId('header-sign-in')).toBeInTheDocument();
        await expect(canvas.getByTestId('header-get-started')).toHaveAttribute(
            'href',
            expect.stringContaining('register'),
        );
        await expect(
            canvas.getByRole('link', { name: 'Pricing', hidden: true }),
        ).toHaveAttribute('href', '/#pricing');
    },
});

/** The Features menu: one entry per feature on the landing page. */
export const FeaturesMenu = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: true } },
    },
    play: async ({ canvas, canvasElement, userEvent }) => {
        await userEvent.click(canvas.getByTestId('header-features'));

        const body = canvasElement.ownerDocument.body;
        await waitFor(() =>
            expect(body.querySelector('a[href="/#models"]')).toBeVisible(),
        );
    },
});

/** A visitor while registration is closed: the call to action goes to the chat, which asks them to sign in. */
export const RegistrationClosed = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: false } },
    },
    play: async ({ canvas }) => {
        await expect(canvas.getByTestId('header-get-started')).toHaveAttribute(
            'href',
            expect.stringContaining('chat'),
        );
    },
});

/** A signed-in user: the link back to the chat. */
export const SignedIn = meta.story({
    parameters: { inertia: { auth: { user } } },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'Open chat', hidden: true }),
        ).toBeInTheDocument();
        await expect(canvas.queryByTestId('header-sign-in')).toBeNull();
    },
});

/** Scrolling down hides it; scrolling back up brings it back as an island. */
export const Scrolling = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: true } },
    },
    play: async ({ canvas }) => {
        const header = canvas.getByTestId('site-header');

        window.scrollTo({ top: 400, behavior: 'instant' });
        await waitFor(() =>
            expect(header).toHaveAttribute('data-nav', 'hidden'),
        );

        window.scrollTo({ top: 300, behavior: 'instant' });
        await waitFor(() =>
            expect(header).toHaveAttribute('data-nav', 'island'),
        );

        window.scrollTo({ top: 0, behavior: 'instant' });
    },
});

/** On a phone: the links fold into a menu. No play function: story tests run at desktop width. */
export const Mobile = meta.story({
    parameters: {
        inertia: { auth: { user: null, registration_enabled: true } },
    },
    globals: { viewport: { value: 'mobile1' } },
});
