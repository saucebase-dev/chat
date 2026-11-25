import preview from '@/.storybook/preview';
import { expect } from 'storybook/test';
import ChatInAction from './ChatInAction.vue';

/**
 * The chat at work: questions about the account in turn over this month's use, and a browser
 * agent's WebMCP calls drifting up.
 */
const meta = preview.meta({
    component: ChatInAction,
    parameters: { layout: 'padded' },
});
export default meta;

/** Both cells, with the question deck and the agent's log. */
export const Default = meta.story({
    play: async ({ canvas }) => {
        await expect(canvas.getAllByTestId('action-cell')).toHaveLength(2);
        await expect(canvas.getByTestId('agent-log')).toHaveTextContent(
            'ask_this_assistant',
        );
    },
});
