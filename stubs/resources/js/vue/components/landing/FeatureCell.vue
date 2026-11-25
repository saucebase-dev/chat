<script setup lang="ts">
/*
 * One cell of a ruled grid (FeatureGrid, ChatInAction): its words, then its drawing running to
 * the cell's foot. The grid draws the outer top and left rules; each cell its right and bottom.
 * `lead` sets the words as one line, the claim in the ink and the rest muted.
 */
withDefaults(
    defineProps<{
        title: string;
        text: string;
        wide?: boolean;
        lead?: boolean;
    }>(),
    { wide: false, lead: false },
);
</script>

<template>
    <article
        class="border-border col-span-6 flex min-w-0 flex-col gap-6 overflow-hidden border-r border-b px-6 pt-7 sm:col-span-3 sm:px-10 sm:pt-10"
        :class="wide ? 'lg:col-span-3' : 'lg:col-span-2'"
        data-testid="feature-cell"
    >
        <p
            v-if="lead"
            class="text-muted-foreground max-w-xl text-xl leading-snug"
        >
            <b class="text-foreground font-medium">{{ $t(title) }}</b>
            {{ $t(text) }}
        </p>
        <div v-else class="flex flex-col gap-2">
            <h3 class="text-xl font-medium">{{ $t(title) }}</h3>
            <p class="text-muted-foreground">{{ $t(text) }}</p>
        </div>
        <div
            class="relative isolate mt-auto h-[200px] sm:h-[260px]"
            :class="{ 'lg:h-[320px]': wide }"
            data-testid="feature-art"
        >
            <!-- the floor every drawing stands on: a soft shade squashed to the isometric 2:1, lighter on the light ground -->
            <i
                class="absolute top-[70%] left-1/2 -z-10 aspect-[2/1] w-[160%] -translate-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--foreground)_6%,transparent),transparent)] dark:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent)]"
                aria-hidden="true"
            />
            <slot />
        </div>
    </article>
</template>
