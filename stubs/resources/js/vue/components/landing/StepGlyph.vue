<script setup lang="ts">
// A reply's step as a shape and a colour, so colour is never the only sign. 16 px unless the
// caller's class says otherwise (size-8).
import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'vue';
import type { State } from './content';

defineProps<{ state: State; class?: HTMLAttributes['class'] }>();

const tone: Record<State, string> = {
    done: 'stroke-done',
    failed: 'stroke-failed',
    tool: 'stroke-tool',
};
</script>

<template>
    <svg
        :class="
            cn(
                'size-4 shrink-0 fill-none stroke-[1.5]',
                tone[state],
                $props.class,
            )
        "
        viewBox="0 0 16 16"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <circle cx="8" cy="8" r="7" />
        <path v-if="state === 'done'" d="m5 8.2 2.1 2.1L11 6.2" />
        <path
            v-else-if="state === 'failed'"
            d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8"
        />
        <!-- a tool: a small spark -->
        <path v-else d="M8 4.8v6.4M4.8 8h6.4" />
    </svg>
</template>
