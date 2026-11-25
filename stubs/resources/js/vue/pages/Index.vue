<script setup lang="ts">
/*
 * The chat's landing page, in the site's layout (the bar and the footer, as on every public
 * page). Each section is its own component in components/landing; their words and sample data
 * are in components/landing/content.ts; their motion is in resources/css/chat.css.
 */
import GlobalComponents from '@/components/GlobalComponents.vue';
import ChatInAction from '@/components/landing/ChatInAction.vue';
import ClosingCta from '@/components/landing/ClosingCta.vue';
import FeatureGrid from '@/components/landing/FeatureGrid.vue';
import HeroSection from '@/components/landing/HeroSection.vue';
import PricingSection from '@/components/landing/PricingSection.vue';
import SiteLayout from '@/layouts/SiteLayout.vue';
import { useSettings } from '@saucebase/vue/composables/useSettings';
import { computed } from 'vue';

const settings = useSettings();
const name = computed(() => settings.value.general.site_name);

const heading =
    'text-4xl font-medium tracking-[-0.03em] text-balance [font-stretch:104%] md:text-5xl';
</script>

<template>
    <SiteLayout
        :title="$t(':name: the assistant that knows your account', { name })"
        :description="
            settings.general.site_description ??
            $t(
                'An AI chat that streams its answers, searches the web, draws images and reads your own plan and limits.',
            )
        "
        image="/share.jpg"
    >
        <main id="top" data-testid="chat-home">
            <GlobalComponents position="home::content.before" />

            <HeroSection />

            <section
                id="features"
                class="scroll-mt-16 py-24 md:py-32"
                aria-labelledby="features-h"
            >
                <div class="chat-wrap">
                    <div
                        class="mx-auto mb-16 flex max-w-3xl flex-col items-center gap-4 text-center"
                    >
                        <span
                            class="bg-primary text-primary-foreground rounded-full px-3 py-1 text-sm font-medium"
                            >{{ $t('Features') }}</span
                        >
                        <h2 id="features-h" :class="heading">
                            {{
                                $t(
                                    'Everything a good conversation needs',
                                )
                            }}
                        </h2>
                        <p class="text-muted-foreground text-lg">
                            {{
                                $t(
                                    ':name answers as it writes, reaches for the right tool and keeps every chat, with the models your admin picks.',
                                    { name },
                                )
                            }}
                        </p>
                    </div>
                    <FeatureGrid />
                </div>
            </section>

            <section
                id="in-action"
                class="scroll-mt-16 pb-24 md:pb-32"
                aria-labelledby="in-action-h"
            >
                <div class="chat-wrap">
                    <div class="mb-16 flex max-w-3xl flex-col gap-4">
                        <h2 id="in-action-h" :class="heading">
                            {{ $t('Answers about you, not a guess') }}
                        </h2>
                        <p class="text-muted-foreground text-lg">
                            {{
                                $t(
                                    'The assistant looks up what it needs before it answers, and an agent in your browser can use the chat the way you do.',
                                )
                            }}
                        </p>
                    </div>
                    <ChatInAction />
                </div>
            </section>

            <PricingSection />

            <GlobalComponents position="home::content.after" />

            <ClosingCta />
        </main>
    </SiteLayout>
</template>
