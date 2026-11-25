<script setup lang="ts">
// Pricing: what every plan includes beside the two plans, then the buyer's last questions,
// by topic.
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useStartChatting } from '@/composables/useStartChatting';
import { Link } from '@inertiajs/vue3';
import { ArrowRight, Check, CircleCheck } from '@lucide/vue';
import { useSettings } from '@saucebase/vue/composables/useSettings';
import { computed } from 'vue';
import { included, plans, questions } from './content';

const { href, start } = useStartChatting();
const settings = useSettings();
const name = computed(() => settings.value.general.site_name);
</script>

<template>
    <section id="pricing" class="py-24 md:py-32" aria-labelledby="pricing-h">
        <div class="chat-wrap grid gap-6 lg:grid-cols-12">
            <div class="flex flex-col gap-5 lg:col-span-4">
                <h2
                    id="pricing-h"
                    class="text-4xl font-medium tracking-[-0.03em] md:text-5xl"
                >
                    {{ $t('Pricing') }}
                </h2>
                <p class="text-muted-foreground">
                    {{
                        $t(
                            'Free for 50 messages and 5 images a month, with no card. Pro raises that to 2,000 messages and 100 images.',
                        )
                    }}
                </p>
                <p class="font-medium">{{ $t('Every plan includes') }}</p>
                <ul class="flex flex-col gap-3">
                    <li
                        v-for="line in included"
                        :key="line"
                        class="flex items-center gap-3"
                    >
                        <CircleCheck
                            class="fill-primary text-primary-foreground size-5"
                        />
                        {{ $t(line) }}
                    </li>
                </ul>
            </div>

            <article
                v-for="plan in plans"
                :key="plan.name"
                class="bg-card flex flex-col gap-4 rounded-2xl px-8 py-6 lg:col-span-4"
                :class="
                    plan.featured
                        ? 'border-primary border-[3px] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.3)]'
                        : 'border-border border-2'
                "
                data-testid="plan-card"
            >
                <h3 class="font-medium">{{ $t(plan.name) }}</h3>
                <p class="flex items-baseline gap-2">
                    <span class="text-5xl font-medium tracking-[-0.04em]">{{
                        plan.price
                    }}</span>
                    <small class="text-muted-foreground text-sm">{{
                        $t(plan.per)
                    }}</small>
                </p>
                <p class="text-foreground/80">{{ $t(plan.for) }}</p>
                <Link
                    v-if="plan.featured"
                    :class="
                        cn(buttonVariants({ size: 'lg' }), 'h-11 text-[15px]')
                    "
                    :href="route('billing.plans')"
                >
                    {{ $t('Get the Pro plan') }} <ArrowRight />
                </Link>
                <a
                    v-else
                    :class="
                        cn(
                            buttonVariants({ variant: 'link', size: 'lg' }),
                            'text-foreground h-11 text-[15px] underline underline-offset-4',
                        )
                    "
                    :href="href"
                    @click="start"
                >
                    {{ $t('Try the free plan') }} <ArrowRight />
                </a>
                <ul class="border-border flex flex-col gap-2 border-t pt-4">
                    <li
                        v-for="line in plan.lines"
                        :key="line"
                        class="flex items-center gap-3"
                    >
                        <Check class="text-muted-foreground size-4" />
                        {{ $t(line) }}
                    </li>
                </ul>
            </article>
        </div>

        <div
            id="questions"
            class="chat-wrap mt-24 grid scroll-mt-24 gap-10 md:mt-32 lg:grid-cols-12"
        >
            <div class="flex flex-col gap-4 lg:col-span-4">
                <h2
                    id="questions-h"
                    class="text-4xl font-medium tracking-[-0.03em] md:text-5xl"
                >
                    {{ $t('Questions') }}
                </h2>
                <p class="text-muted-foreground">
                    {{ $t('What people ask before their first chat.') }}
                </p>
            </div>

            <div class="flex flex-col gap-12 lg:col-span-8">
                <section
                    v-for="group in questions"
                    :key="group.topic"
                    :aria-label="$t(group.topic)"
                >
                    <h3
                        class="text-muted-foreground mb-3 font-mono text-xs font-medium tracking-[0.08em] uppercase"
                    >
                        {{ $t(group.topic) }}
                    </h3>
                    <dl>
                        <div
                            v-for="item in group.items"
                            :key="item.q"
                            class="border-border grid gap-2 border-t py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
                        >
                            <dt class="font-medium">{{ $t(item.q, { name }) }}</dt>
                            <dd class="text-muted-foreground">
                                {{ $t(item.a, { name }) }}
                            </dd>
                        </div>
                    </dl>
                </section>
            </div>
        </div>
    </section>
</template>
