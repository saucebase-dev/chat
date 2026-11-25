<script setup lang="ts">
// The assistant's tools as stacked pills: the provider's web search, image generation and the
// one that reads the user's own account.
const pills = [
    { label: 'Web search', dot: 'bg-tool' },
    { label: 'Generate image', dot: 'bg-tool' },
    { label: 'About my account', dot: 'bg-done' },
    { label: 'Your next tool', dot: 'bg-muted-foreground/40' },
];
const ring = 'size-2 rounded-full border-[1.5px] border-current opacity-50';
</script>

<template>
    <div
        class="grid content-start gap-2 [mask-image:linear-gradient(#000_70%,transparent)] px-2"
        role="img"
        :aria-label="
            $t(
                'Three tools: web search, image generation and the user’s own account, with room for one more',
            )
        "
    >
        <span
            v-for="(pill, i) in pills"
            :key="pill.label"
            class="border-border bg-background text-muted-foreground flex h-12 items-center gap-3 rounded-xl border px-4 font-mono text-xs font-medium tracking-[0.08em] uppercase"
            :class="{ 'border-dashed bg-transparent': i === pills.length - 1 }"
        >
            <i class="size-2 rounded-full" :class="pill.dot" />
            <span class="flex-1 text-center">{{ $t(pill.label) }}</span>
            <i :class="ring" />
        </span>
    </div>
</template>
