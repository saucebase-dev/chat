<script setup lang="ts">
/*
 * An image made in the chat: the prompt, the step, and the picture inline, drawn here in shapes
 * (a lighthouse at dusk) so the page needs no image file.
 */
import StepGlyph from '../StepGlyph.vue';
</script>

<template>
    <div
        class="border-border bg-background mx-auto flex h-full max-w-[400px] flex-col gap-3 rounded-t-xl border border-b-0 px-4 pt-4 text-[13px] [mask-image:linear-gradient(#000_85%,transparent)]"
        role="img"
        :aria-label="
            $t(
                'A request for a lighthouse at dusk, and the generated image shown in the chat',
            )
        "
    >
        <p
            class="bg-muted ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2"
        >
            {{ $t('Draw a lighthouse at dusk') }}
        </p>
        <p class="text-muted-foreground flex items-center gap-2">
            <StepGlyph state="done" />
            {{ $t('Created an image') }}
        </p>
        <!-- the picture: sky, sun, sea and the lighthouse with its beam -->
        <div
            class="relative isolate aspect-[16/10] w-[85%] overflow-hidden rounded-lg bg-[linear-gradient(#2b2350,#c2671c_70%,#f2b36b)]"
            aria-hidden="true"
        >
            <i
                class="absolute bottom-[30%] left-[18%] size-10 rounded-full bg-[#ffd9a0] opacity-90"
            />
            <i
                class="absolute inset-x-0 bottom-0 h-[32%] bg-[linear-gradient(#1d3a52,#0f2233)]"
            />
            <i
                class="absolute right-[24%] bottom-[30%] h-[46%] w-[7%] bg-[repeating-linear-gradient(#f3efe6_0_8px,#c2362b_8px_16px)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]"
            />
            <i
                class="absolute right-[24%] bottom-[76%] h-[6%] w-[7%] rounded-t-full bg-[#26251e]"
            />
            <i
                class="absolute right-[27%] bottom-[73%] h-[10%] w-[70%] origin-right bg-[linear-gradient(to_left,rgb(255_230_170/0.7),transparent)] [clip-path:polygon(0_0,100%_40%,100%_60%,0_100%)]"
            />
        </div>
    </div>
</template>
