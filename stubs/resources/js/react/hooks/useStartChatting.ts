import { usePage } from '@inertiajs/react';
import { useAuth } from '@saucebase/react/hooks/useAuth';
import type { MouseEvent } from 'react';

/**
 * The landing page's main action, "Start chatting": a guest signs up first (in a modal where
 * the site uses one); a member goes straight to the chat.
 */
export function useStartChatting() {
    const page = usePage();
    const { signup } = useAuth();

    const auth = page.props.auth as
        { user?: unknown; registration_enabled?: boolean } | undefined;

    const canSignUp =
        !auth?.user && !!auth?.registration_enabled && route().has('register');

    const href = canSignUp ? route('register') : route('ai-chat.index');

    function start(event: MouseEvent) {
        if (canSignUp) {
            signup(event);
        }
    }

    return { href, start };
}
