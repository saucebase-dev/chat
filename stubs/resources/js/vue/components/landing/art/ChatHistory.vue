<script setup lang="ts">
/*
 * The chat history as the sidebar shows it: a new chat at the top whose name turns every 4 s
 * from "New chat" to the title it was given, over the older chats by day. The two names share
 * one grid cell, so the row never changes size.
 */
import { MessageSquare, Plus } from '@lucide/vue';

// chat-swap shows its element for the first half of 8 s; the -4 s delay shows the second half
const second = 'opacity-0 [--delay:-4s]';

const days = [
    { name: 'Yesterday', chats: ['Trip to Lisbon', 'Cover letter draft'] },
    {
        name: 'Last week',
        chats: ['Sourdough timings', 'SQL join question', 'Gift ideas'],
    },
];
</script>

<template>
    <div
        class="border-border bg-background mx-auto flex h-full max-w-[460px] flex-col gap-4 rounded-t-2xl border border-b-0 px-5 pt-4 text-[13px] shadow-[0_-10px_30px_-20px_rgb(0_0_0/0.25)] [mask-image:linear-gradient(#000_80%,transparent)]"
        role="img"
        :aria-label="
            $t(
                'The chat history: a new chat that gets its title, above yesterday’s and last week’s chats',
            )
        "
    >
        <span
            class="bg-primary text-primary-foreground flex items-center gap-2 self-start rounded-lg px-3 py-2 font-medium"
        >
            <Plus class="size-4" />
            {{ $t('New chat') }}
        </span>

        <section class="flex flex-col gap-1">
            <h4
                class="text-muted-foreground font-mono text-[11px] tracking-[0.06em] uppercase"
            >
                {{ $t('Today') }}
            </h4>
            <p class="bg-muted flex items-center gap-2.5 rounded-md px-2.5 py-2">
                <MessageSquare class="text-muted-foreground size-4" />
                <span class="grid font-medium">
                    <span
                        class="motion-safe:animate-chat-swap text-muted-foreground col-start-1 row-start-1"
                        >{{ $t('New chat') }}</span
                    >
                    <span
                        class="motion-safe:animate-chat-swap col-start-1 row-start-1"
                        :class="second"
                        >{{ $t('Lighthouse at dusk') }}</span
                    >
                </span>
            </p>
        </section>

        <section
            v-for="day in days"
            :key="day.name"
            class="flex flex-col gap-1"
        >
            <h4
                class="text-muted-foreground font-mono text-[11px] tracking-[0.06em] uppercase"
            >
                {{ $t(day.name) }}
            </h4>
            <p
                v-for="chat in day.chats"
                :key="chat"
                class="flex items-center gap-2.5 rounded-md px-2.5 py-2"
            >
                <MessageSquare class="text-muted-foreground size-4" />
                <span class="truncate">{{ $t(chat) }}</span>
            </p>
        </section>
    </div>
</template>
