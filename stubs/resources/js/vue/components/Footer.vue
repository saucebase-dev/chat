<script setup lang="ts">
/*
 * The site's footer, the same on the landing page, the sign-in pages and the legal pages: the
 * product's links on the page's dark band, opened by the logo at a third of the page's width.
 * It is dark in both themes; the `dark` class gives everything inside the dark tokens.
 */
import LanguageSelector from '@/components/LanguageSelector.vue';
import ThemeSelector from '@/components/ThemeSelector.vue';
import { sections } from '@/components/landing/content';
import { Link, usePage } from '@inertiajs/vue3';
import type { MenuItem } from '@saucebase/core/types';
import { useAuth } from '@saucebase/vue/composables/useAuth';
import { brandAssetUrl } from '@saucebase/core/lib/settings';
import { useSettings } from '@saucebase/vue/composables/useSettings';
import { handleAction } from '@saucebase/vue/lib/navigation';
import { computed } from 'vue';

const settings = useSettings();
const page = usePage();
const { login } = useAuth();

const name = computed(() => settings.value.general.site_name);
const user = computed(() => (page.props.auth as { user?: unknown })?.user);

// The landing page's sections, from any page: the bar's, after the features.
const product = [{ label: 'Features', href: '/#features' }, ...sections];

// Other modules' public pages (the blog, the roadmap).
const pages = computed<MenuItem[]>(() =>
    ((page.props.navigation as { landing?: MenuItem[] })?.landing ?? []).filter(
        (item) => item.url !== route('billing.plans'),
    ),
);

const link = 'text-foreground/85 hover:text-foreground transition-colors';
const heading = 'text-muted-foreground text-sm font-medium';
</script>

<template>
    <footer
        class="dark bg-background text-foreground relative mt-auto w-full overflow-hidden"
        data-testid="site-footer"
    >
        <div
            class="mx-auto w-[min(100%-48px,1280px)] pt-16 md:w-[min(100%-160px,1280px)]"
        >
            <!-- the signature: the logo at a third of the page, in its artwork for dark grounds -->
            <img
                class="mb-16 block h-auto w-full select-none sm:w-1/2 md:w-1/3"
                :src="brandAssetUrl(settings.general, 'site_logo_on_dark')"
                :alt="name"
                width="210"
                height="64"
                loading="lazy"
                data-testid="footer-logo"
            />

            <div
                class="[display:grid] grid-cols-2 gap-10 text-[15px] sm:grid-cols-3 md:grid-cols-12"
            >
                <p
                    class="text-muted-foreground col-span-2 max-w-xs sm:col-span-3 md:col-span-5"
                    data-testid="footer-tagline"
                >
                    {{
                        $t(
                            'An assistant that answers as it writes, searches the web, draws images and knows your account.',
                        )
                    }}
                </p>
                <nav
                    class="flex flex-col gap-4 md:col-span-2 md:col-start-7"
                    :aria-label="$t('Product')"
                >
                    <p :class="heading">{{ $t('Product') }}</p>
                    <ul class="flex flex-col gap-3">
                        <li v-for="item in product" :key="item.href">
                            <a :class="link" :href="item.href">{{
                                $t(item.label)
                            }}</a>
                        </li>
                    </ul>
                </nav>
                <nav
                    class="flex flex-col gap-4 md:col-span-2"
                    :aria-label="$t('Account')"
                >
                    <p :class="heading">{{ $t('Account') }}</p>
                    <ul class="flex flex-col gap-3">
                        <li v-if="route().has('login') && !user">
                            <a
                                :class="link"
                                :href="route('login')"
                                @click="login"
                                >{{ $t('Sign in') }}</a
                            >
                        </li>
                        <li v-if="route().has('ai-chat.index') && user">
                            <Link :class="link" :href="route('ai-chat.index')">{{
                                $t('Open chat')
                            }}</Link>
                        </li>
                        <li v-if="route().has('logout') && user">
                            <!-- The action, not a plain post: logging out is confirmed the same way here as in the app. -->
                            <button
                                type="button"
                                :class="[link, 'cursor-pointer']"
                                data-testid="logout-button"
                                @click="handleAction('logout', $event)"
                            >
                                {{ $t('Log out') }}
                            </button>
                        </li>
                    </ul>
                </nav>
                <nav
                    class="flex flex-col gap-4 md:col-span-2"
                    :aria-label="$t('More')"
                >
                    <p :class="heading">{{ $t('More') }}</p>
                    <ul class="flex flex-col gap-3">
                        <li v-for="item in pages" :key="item.slug">
                            <component
                                :is="item.external ? 'a' : Link"
                                :class="link"
                                :href="item.url"
                                :target="item.newPage ? '_blank' : undefined"
                            >
                                {{ $t(item.title) }}
                            </component>
                        </li>
                        <li>
                            <Link :class="link" :href="route('privacy')">{{
                                $t('Privacy')
                            }}</Link>
                        </li>
                        <li>
                            <Link :class="link" :href="route('terms')">{{
                                $t('Terms')
                            }}</Link>
                        </li>
                    </ul>
                </nav>
            </div>

            <div
                class="border-border text-muted-foreground mt-12 flex flex-col items-center justify-between gap-4 border-t py-6 text-sm sm:flex-row"
            >
                <span class="flex flex-wrap items-center justify-center gap-x-2">
                    <span data-testid="footer-app-name">
                        © {{ new Date().getFullYear() }} {{ name }}
                    </span>
                    <span aria-hidden="true">·</span>
                    <!-- the template's credit; delete it freely -->
                    <a
                        class="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                        href="https://saucebase.dev/?utm_source=chat-template&utm_medium=footer"
                        data-testid="footer-credit"
                    >
                        {{ $t('Cooked with') }}
                        <img
                            class="size-4"
                            src="/images/saucebase-mark.svg"
                            alt=""
                        />
                        <b class="text-foreground/85 font-medium">Saucebase</b>
                    </a>
                </span>
                <div class="flex items-center gap-2">
                    <LanguageSelector mode="standalone" />
                    <ThemeSelector mode="standalone" />
                </div>
            </div>
        </div>
    </footer>
</template>
