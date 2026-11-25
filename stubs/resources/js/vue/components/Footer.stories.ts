import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import Footer from './Footer.vue';

/**
 * The public site's footer, dark in both themes: the logo for dark grounds, the landing
 * page's sections, sign-in or the chat, the legal pages, and the year and site name.
 *
 * The name comes from the brand settings (`settings.general.site_name`).
 */
const meta = preview.meta({
    title: 'Layout/Footer',
    component: Footer,
    parameters: {
        // In its own frame: the logo is sized from the window's width, which inline would
        // be the whole docs page's.
        docs: { story: { inline: false, iframeHeight: '400px' } },
        layout: 'fullscreen',
    },
});
export default meta;

/** With the default site name. */
export const Default = meta.story({
    play: async ({ canvas }) => {
        await expect(canvas.getByTestId('footer-app-name')).toHaveTextContent(
            'Saucebase',
        );
        await expect(
            canvas.getByRole('link', { name: 'Privacy' }),
        ).toBeVisible();
    },
});

/** A long site name, in the copyright line. */
export const LongName = meta.story({
    parameters: {
        inertia: {
            settings: {
                sections: [],
                general: { site_name: 'Northwind Analytics' },
            },
        },
    },
});
