import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import FeatureGrid from './FeatureGrid.vue';

/**
 * The features as one ruled grid: streaming, tools and images, then the models and the chat
 * history, each its words above a drawing of the thing.
 */
const meta = preview.meta({
    component: FeatureGrid,
    parameters: { layout: 'padded' },
});
export default meta;

/** The five features, each with its drawing. */
export const Default = meta.story({
    play: async ({ canvas }) => {
        await expect(canvas.getAllByTestId('feature-cell')).toHaveLength(5);
        await expect(
            canvas.getByRole('heading', { name: 'Images, right in the chat' }),
        ).toBeVisible();
    },
});
