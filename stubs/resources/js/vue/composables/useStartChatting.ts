import { usePage } from '@inertiajs/vue3';
import { useAuth } from '@saucebase/vue/composables/useAuth';
import { computed } from 'vue';

/**
 * The landing page's main action, "Start chatting": a guest signs up first (in a modal where
 * the site uses one); a member goes straight to the chat.
 */
export function useStartChatting() {
    const page = usePage();
    const { signup } = useAuth();

    const auth = computed(
        () =>
            page.props.auth as
                { user?: unknown; registration_enabled?: boolean } | undefined,
    );

    const canSignUp = computed(
        () =>
            !auth.value?.user &&
            !!auth.value?.registration_enabled &&
            route().has('register'),
    );

    const href = computed(() =>
        canSignUp.value ? route('register') : route('ai-chat.index'),
    );

    function start(event: MouseEvent) {
        if (canSignUp.value) {
            signup(event);
        }
    }

    return { href, start };
}
