<script setup lang="ts">
/*
 * The site's bar, for every page in SiteLayout. Flat across the top of the page; out of the
 * way while the reader scrolls down; back as a floating island when they scroll up. The
 * island is only a ground drawn behind the bar's own content, so the logo, links and buttons
 * never move: the switch is a fade. It stays while its menus are open or hold the focus.
 */
import AppLogo from '@/components/AppLogo.vue';
import ThemeSelector from '@/components/ThemeSelector.vue';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { featureMenu, sections } from '@/components/landing/content';
import { useStartChatting } from '@/composables/useStartChatting';
import { Link, usePage } from '@inertiajs/vue3';
import {
    ChevronDown,
    ChevronRight,
    History,
    Image as ImageIcon,
    Menu,
    MessageSquareText,
    SlidersHorizontal,
    Wrench,
    X,
} from '@lucide/vue';
import { useAuth } from '@saucebase/vue/composables/useAuth';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const page = usePage();
const { login } = useAuth();
const { href: startHref, start } = useStartChatting();
const user = computed(() => (page.props.auth as { user?: unknown })?.user);

const icons = {
    stream: MessageSquareText,
    tools: Wrench,
    image: ImageIcon,
    models: SlidersHorizontal,
    history: History,
};

const bar = ref<HTMLElement>();
const state = ref<'flat' | 'hidden' | 'island'>('flat');
const featuresOpen = ref(false);
const menuOpen = ref(false);
let lastY = 0;

function follow() {
    const y = window.scrollY;

    if (Math.abs(y - lastY) < 6) {
        return;
    }

    const busy =
        featuresOpen.value ||
        menuOpen.value ||
        !!bar.value?.matches(':focus-within');
    const down = y > lastY && !busy;

    lastY = y;
    if (y < 80) {
        state.value = 'flat';
    } else {
        state.value = down ? 'hidden' : 'island';
    }
}

onMounted(() => window.addEventListener('scroll', follow, { passive: true }));
onBeforeUnmount(() => window.removeEventListener('scroll', follow));

const link =
    'text-foreground/80 hover:text-foreground rounded-lg px-3 py-2 text-[15px] font-medium transition-colors';
</script>

<template>
    <header
        ref="bar"
        class="fixed inset-x-0 top-0 z-50 h-16 transition-[opacity,visibility] duration-200 lg:h-20"
        :class="{
            'bg-background border-border motion-safe:animate-chat-show border-b':
                state === 'flat',
            'motion-safe:animate-chat-show-again': state === 'island',
            'pointer-events-none invisible opacity-0': state === 'hidden',
        }"
        :data-nav="state === 'flat' ? undefined : state"
        data-testid="site-header"
    >
        <div
            class="chat-wrap relative isolate flex h-full items-center justify-between gap-6"
            :class="{
                'before:border-border before:bg-background/70 before:absolute before:-inset-x-4 before:inset-y-1 before:-z-10 before:rounded-2xl before:border before:shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_-8px_rgb(0_0_0/0.18)] before:backdrop-blur-lg before:backdrop-saturate-150 sm:before:-inset-x-5 lg:before:inset-y-2':
                    state === 'island',
            }"
        >
            <Link href="/" class="flex shrink-0 items-center">
                <!-- the lockup, and on a phone just the mark -->
                <span class="flex max-sm:hidden"><AppLogo size="md" /></span>
                <span class="flex sm:hidden"
                    ><AppLogo size="md" variant="icon"
                /></span>
            </Link>

            <nav
                class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
                :aria-label="$t('Main')"
            >
                <Popover v-model:open="featuresOpen">
                    <!-- a button, not a link: it opens the menu and goes nowhere -->
                    <PopoverTrigger
                        :class="[link, 'inline-flex items-center gap-1']"
                        data-testid="header-features"
                    >
                        {{ $t('Features') }}
                        <ChevronDown
                            class="size-3.5 transition-transform"
                            :class="{ 'rotate-180': featuresOpen }"
                        />
                    </PopoverTrigger>
                    <PopoverContent
                        align="start"
                        :side-offset="12"
                        class="grid w-[540px] grid-cols-2 gap-1 rounded-xl p-2"
                    >
                        <a
                            v-for="item in featureMenu"
                            :key="item.href"
                            :href="item.href"
                            class="hover:bg-muted flex gap-3 rounded-lg p-3 transition-colors"
                            @click="featuresOpen = false"
                        >
                            <span
                                class="bg-muted text-foreground border-border grid size-10 shrink-0 place-items-center rounded-lg border"
                            >
                                <component
                                    :is="icons[item.icon]"
                                    class="size-5"
                                />
                            </span>
                            <span class="flex flex-col gap-0.5">
                                <span class="text-sm font-medium">{{
                                    $t(item.label)
                                }}</span>
                                <span class="text-muted-foreground text-sm">{{
                                    $t(item.text)
                                }}</span>
                            </span>
                        </a>
                    </PopoverContent>
                </Popover>
                <a
                    v-for="item in sections"
                    :key="item.href"
                    :class="link"
                    :href="item.href"
                    >{{ $t(item.label) }}</a
                >
            </nav>

            <div class="flex items-center gap-2">
                <!-- a phone has no room beside the call to action: its menu holds the switch -->
                <span class="flex max-sm:hidden" data-testid="header-theme">
                    <ThemeSelector />
                </span>
                <a
                    v-if="route().has('login') && !user"
                    :class="[link, 'max-lg:hidden']"
                    :href="route('login')"
                    data-testid="header-sign-in"
                    @click="login"
                    >{{ $t('Sign in') }}</a
                >
                <Link
                    v-else-if="user && route().has('ai-chat.index')"
                    :class="[link, 'max-lg:hidden']"
                    :href="route('ai-chat.index')"
                    >{{ $t('Open chat') }}</Link
                >
                <a
                    class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors max-[359px]:hidden"
                    :href="startHref"
                    data-testid="header-get-started"
                    @click="start"
                >
                    {{ $t('Start chatting free') }}
                    <ChevronRight class="size-4" />
                </a>
                <button
                    type="button"
                    class="text-foreground/80 hover:bg-muted rounded-lg p-2 lg:hidden"
                    :aria-expanded="menuOpen"
                    :aria-label="$t('Menu')"
                    @click="menuOpen = !menuOpen"
                >
                    <X v-if="menuOpen" class="size-5" />
                    <Menu v-else class="size-5" />
                </button>
            </div>

            <!-- a phone's and a tablet's menu: the same entries, stacked -->
            <div
                v-if="menuOpen"
                class="bg-popover border-border absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-xl border p-2 shadow-lg lg:hidden"
            >
                <a
                    v-for="item in [...featureMenu, ...sections]"
                    :key="item.href"
                    :href="item.href"
                    class="hover:bg-muted rounded-lg px-3 py-2.5 text-[15px] font-medium"
                    @click="menuOpen = false"
                    >{{ $t(item.label) }}</a
                >
                <a
                    v-if="route().has('login') && !user"
                    class="border-border hover:bg-muted mt-1 rounded-lg border-t px-3 py-2.5 text-[15px] font-medium"
                    :href="route('login')"
                    @click="
                        menuOpen = false;
                        login($event);
                    "
                    >{{ $t('Sign in') }}</a
                >
                <Link
                    v-else-if="user && route().has('ai-chat.index')"
                    class="border-border hover:bg-muted mt-1 rounded-lg border-t px-3 py-2.5 text-[15px] font-medium"
                    :href="route('ai-chat.index')"
                    @click="menuOpen = false"
                    >{{ $t('Open chat') }}</Link
                >
                <div class="border-border mt-1 border-t px-1 pt-2 sm:hidden">
                    <ThemeSelector inline full-width />
                </div>
            </div>
        </div>
    </header>
</template>
