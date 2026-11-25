/*
 * The landing page's words and sample data, apart from its markup. Strings are English keys
 * for $t(); `:name` is the site's name.
 */

/** How a step in a reply went: done, failed, or a tool still at work. */
export type State = 'done' | 'failed' | 'tool';

/** The bar's sections; "/#" so they work from every page. */
export const sections = [
    { label: 'In action', href: '/#in-action' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Questions', href: '/#questions' },
];

/** The Features menu: one entry per feature cell. */
export const featureMenu = [
    {
        label: 'Streaming',
        text: 'Answers appear as they are written',
        href: '/#streaming',
        icon: 'stream',
    },
    {
        label: 'Tools',
        text: 'Web search and your own account',
        href: '/#tools',
        icon: 'tools',
    },
    {
        label: 'Images',
        text: 'Generated and shown in the chat',
        href: '/#images',
        icon: 'image',
    },
    {
        label: 'Models',
        text: 'Picked from the list your admin sets',
        href: '/#models',
        icon: 'models',
    },
    {
        label: 'History',
        text: 'Every chat kept in the sidebar',
        href: '/#history',
        icon: 'history',
    },
] as const;

export const included = [
    'Web search',
    'Answers about your account',
    'Images in the chat',
    'Chat history',
];

/** Prices and limits as DatabaseSeeder (modules/chat) seeds the plans; keep the two in step. */
export const plans = [
    {
        name: 'Free',
        for: 'Try the assistant on your own questions.',
        price: '€0',
        per: 'a month',
        lines: [
            '50 messages a month',
            '5 images a month',
            'Web search',
            'Answers about your account',
            'Chat history',
        ],
        featured: false,
    },
    {
        name: 'Pro',
        for: 'For people who work with it every day.',
        price: '€12',
        per: 'a month, or €120 a year',
        lines: [
            '2,000 messages a month',
            '100 images a month',
            'Web search',
            'Answers about your account',
            'Chat history',
            'Every model your admin offers',
            'Email support',
        ],
        featured: true,
    },
];

/** The buyer's last questions, by topic. */
export const questions = [
    {
        topic: 'The assistant',
        items: [
            {
                q: 'Which model answers?',
                a: 'One from the list your admin offers, picked above the chat. The admin chooses the models, sets each provider’s key and can add instructions of their own.',
            },
            {
                q: 'Does it search the web?',
                a: 'Yes, with the AI provider’s own web search, when a question needs it.',
            },
            {
                q: 'What can it tell me about my account?',
                a: 'Your profile, your plan and its limits, read from :name itself when you ask.',
            },
        ],
    },
    {
        topic: 'Chats and agents',
        items: [
            {
                q: 'Are my chats kept?',
                a: 'Yes. Each one is saved, titled for you and listed in the sidebar, newest first.',
            },
            {
                q: 'Can the admin read my chats?',
                a: 'Yes. The admin panel has a read-only view of every conversation.',
            },
            {
                q: 'What is WebMCP?',
                a: 'A way for an AI agent in your own browser to use the page. Through it, the agent can ask the assistant, read the open chat, and list or switch chats.',
            },
        ],
    },
    {
        topic: 'Plans and limits',
        items: [
            {
                q: 'What happens after 50 messages?',
                a: 'The chat takes no more until the next month, or until you move to Pro, which allows 2,000 messages and 100 images a month.',
            },
            {
                q: 'When do the limits reset?',
                a: 'On the 1st of every month.',
            },
        ],
    },
];

/** The hero's chat list, newest first; the first is open. */
export const chats = [
    { title: 'My plan and limits', when: 'Now' },
    { title: 'Lighthouse at dusk', when: '12 min' },
    { title: 'Trip to Lisbon', when: 'Yesterday' },
    { title: 'Cover letter draft', when: 'Mon' },
    { title: 'Sourdough timings', when: 'Sun' },
    { title: 'SQL join question', when: '2 Nov' },
];

/** The open chat in the hero: a question about the account, and the answer it read. */
export const transcript = {
    question: 'Which plan am I on, and how many images do I have left?',
    step: 'Looked up your account',
    answer: 'You are on Free: 50 messages and 5 images a month. You have made 2 images since the 1st, so 3 are left until the month resets.',
};

/** The questions asked in turn, in the "in action" deck. */
export const asks: { state: State; title: string; text: string }[] = [
    {
        state: 'done',
        title: 'How many messages do I have left?',
        text: 'Looked up your account',
    },
    {
        state: 'tool',
        title: 'Draw a lighthouse at dusk',
        text: 'Created an image',
    },
    {
        state: 'done',
        title: 'What changed in Laravel this week?',
        text: 'Answered with the provider’s web search',
    },
    {
        state: 'done',
        title: 'When does my plan renew?',
        text: 'Looked up your account',
    },
];

/** A browser agent's calls through WebMCP, oldest first: new rows arrive at the foot. */
export const agentLog: {
    at: string;
    kind: State | 'note';
    tag: string;
    text: string;
}[] = [
    {
        at: '14:00:49',
        kind: 'note',
        tag: 'LIST',
        text: 'list_chat_sessions · 8 chats',
    },
    {
        at: '14:01:02',
        kind: 'tool',
        tag: 'OPEN',
        text: 'open_chat_session · Trip to Lisbon',
    },
    {
        at: '14:01:15',
        kind: 'note',
        tag: 'READ',
        text: 'read_current_chat · 12 messages',
    },
    {
        at: '14:01:31',
        kind: 'tool',
        tag: 'ASK',
        text: 'ask_this_assistant · Summarise this chat in three lines',
    },
    {
        at: '14:01:44',
        kind: 'done',
        tag: 'REPLY',
        text: 'Three lines, streamed back to the agent',
    },
    {
        at: '14:01:58',
        kind: 'tool',
        tag: 'ASK',
        text: 'ask_this_assistant · Which plan am I on?',
    },
    {
        at: '14:02:04',
        kind: 'done',
        tag: 'STEP',
        text: 'Looked up your account',
    },
    {
        at: '14:02:06',
        kind: 'done',
        tag: 'REPLY',
        text: 'Free: 50 messages and 5 images a month',
    },
    {
        at: '14:02:11',
        kind: 'failed',
        tag: 'LIMIT',
        text: 'Monthly message limit reached · try Pro',
    },
];

/** A seeded random walk: the same numbers on the server and in the browser, so hydration matches. */
export function readings(count: number, seed = 7): number[] {
    let s = seed;
    const random = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
    const values: number[] = [];

    for (let i = 0; i < count; i++) {
        values.push(random());
    }

    return values;
}
