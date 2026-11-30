/*
 * The hero's ground: a reply streaming in, word by word, on a plane tilted away from the reader.
 * Words arrive on the right bright green and cool to orange as they age to the left, then fade
 * out. Everything that moves is a transform: the lines of words are drawn once (a seamless loop,
 * twice over) and slide; the colours are two still masks over them; the caret blinks at the
 * right end, where the next word lands.
 */
import { cn } from '@/lib/utils';
import { readings } from './content';

const LOOP = 128; // one loop of words, in viewBox units
const rows = [14, 30, 46, 62, 78]; // each line's top, of 100

// Words as pills of seeded widths, so the server and the browser draw the same picture.
const values = readings(60, 11);
let k = 0;
const words = rows.flatMap((top) => {
    const line: { x: number; y: number; w: number }[] = [];
    let x = 0;

    while (true) {
        const w = 3 + Math.round(values[k++ % values.length] * 9);

        if (x + w > LOOP - 2) {
            break;
        }
        line.push({ x, y: top, w });
        x += w + 2;
    }

    // twice over: sliding by half shows the same picture again
    return [...line, ...line.map((word) => ({ ...word, x: word.x + LOOP }))];
});

const tones = [
    {
        name: 'cool',
        class: 'text-stream-cool [mask-image:linear-gradient(to_right,#000_45%,transparent_85%)]',
    },
    {
        name: 'hot',
        class: 'text-stream-hot [mask-image:linear-gradient(to_right,transparent_45%,#000_85%)]',
    },
];

export function HeroStream() {
    return (
        <div
            className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_35%,#000_75%,transparent)] [perspective:900px]"
            aria-hidden="true"
        >
            {/* the plane carries a 16 x 6 grid; the words run on its left part */}
            <div className="motion-safe:chat-drift absolute bottom-0 -left-1/4 h-3/4 w-[150%] origin-bottom [transform:rotateX(62deg)] bg-[linear-gradient(to_right,var(--grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid)_1px,transparent_1px)] [background-size:calc(100%/16)_100%,100%_calc(100%/6)] opacity-40 [--grid:color-mix(in_oklab,var(--stream-cool)_22%,transparent)] dark:opacity-55">
                <div className="absolute inset-y-0 left-0 w-[38%] [mask-image:linear-gradient(to_right,transparent,#000_45%)]">
                    {tones.map((tone) => (
                        <div
                            key={tone.name}
                            className={cn(
                                'absolute inset-0 overflow-hidden',
                                tone.class,
                            )}
                        >
                            <svg
                                className="motion-safe:animate-chat-slide absolute inset-y-0 left-0 h-full w-[200%] max-w-none fill-current [--duration:16s]"
                                viewBox={`0 0 ${LOOP * 2} 100`}
                                preserveAspectRatio="none"
                            >
                                {words.map((word, i) => (
                                    <rect
                                        key={i}
                                        x={word.x}
                                        y={word.y}
                                        width={word.w}
                                        height="4"
                                        rx="2"
                                        className={i % 3 ? 'opacity-70' : ''}
                                    />
                                ))}
                            </svg>
                        </div>
                    ))}
                </div>
                {/* the caret, where the next word lands */}
                <div className="absolute inset-y-0 left-0 w-[38%]">
                    <i className="bg-stream-hot motion-safe:animate-pulse absolute top-[77%] right-0 h-[6%] w-1.5 rounded-full shadow-[0_0_0_7px_color-mix(in_oklab,var(--stream-hot)_22%,transparent)]" />
                </div>
            </div>
        </div>
    );
}
