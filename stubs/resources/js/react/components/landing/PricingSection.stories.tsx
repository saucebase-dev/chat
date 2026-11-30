import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import { PricingSection } from './PricingSection';

/**
 * Pricing: what every plan includes beside the Free and Pro plans (as the template's seeder
 * makes them), then the buyer's last questions, by topic.
 */
const meta = preview.meta({
    component: PricingSection,
    parameters: {
        layout: 'fullscreen',
        inertia: { auth: { user: null, registration_enabled: true } },
    },
});
export default meta;

/** The two plans with their prices and limits, and the questions. */
export const Default = meta.story({
    play: async ({ canvas }) => {
        const plans = canvas.getAllByTestId('plan-card');

        await expect(plans).toHaveLength(2);
        await expect(plans[0]).toHaveTextContent('50 messages a month');
        await expect(plans[1]).toHaveTextContent('€12');
        await expect(plans[1]).toHaveTextContent('€120 a year');
        await expect(
            canvas.getByRole('link', { name: /Get the Pro plan/ }),
        ).toHaveAttribute('href', expect.stringContaining('plans'));
    },
});
