/*
 * The chat at work, in two ruled cells: the latest question (a new one every few seconds, the
 * front card going to the back of the stack) over this month's use and a reply streaming in;
 * and a browser agent's WebMCP calls filling in at its foot. Both move as transforms only.
 */
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';
import type { CSSProperties } from 'react';
import { agentLog, asks, readings } from './content';
import { FeatureCell } from './FeatureCell';
import { StepGlyph } from './StepGlyph';

// the streaming reply in the middle card: lines of words, drawn twice over to slide
const LOOP = 64;
const values = readings(30, 5);
let k = 0;
const words = [20, 50, 80].flatMap((top) => {
    const line: { x: number; y: number; w: number }[] = [];
    let x = 0;

    while (true) {
        const w = 3 + Math.round(values[k++ % values.length] * 8);

        if (x + w > LOOP - 2) {
            break;
        }
        line.push({ x, y: top, w });
        x += w + 2;
    }

    return [...line, ...line.map((word) => ({ ...word, x: word.x + LOOP }))];
});

const meters = [
    { label: 'Messages this month', used: 12, of: 50, place: 'justify-self-end' },
    { label: 'Images this month', used: 2, of: 5, place: 'justify-self-start' },
];

const tag = {
    done: 'text-done',
    failed: 'text-failed bg-failed/12',
    tool: 'text-tool',
    note: 'text-muted-foreground',
};

// the stack held still (reduced motion): first in front, then second and third behind, fourth away
const still: CSSProperties[] = [
    { zIndex: 4 },
    { zIndex: 2, transform: 'translateY(-10px) scale(0.95)' },
    { zIndex: 1, transform: 'translateY(-20px) scale(0.9)' },
    { zIndex: 0, opacity: 0 },
];

// a card running into the cell's foot: no bottom border or corners, cut like the others
const card =
    'border-border bg-background flex flex-col gap-2.5 rounded-t-xl border border-b-0 px-4 pt-3.5';
// a side card: as wide as the middle one, faded, for the cell's edge to cut
const side = 'w-[360px] max-w-none opacity-45 max-sm:hidden';
const ruled =
    'overflow-hidden bg-[repeating-linear-gradient(to_right,transparent_0_31px,color-mix(in_oklab,var(--foreground)_7%,transparent)_31px_32px)]';

export function ChatInAction() {
    const t = useT();

    return (
        <div className="border-border grid grid-cols-6 border-t border-l">
            <FeatureCell
                title="Ask about your own account."
                text="It reads your profile, plan and limits from the app, so the answer is about you."
                wide
                lead
                data-testid="action-cell"
            >
                <div
                    className="flex h-full flex-col items-center gap-4"
                    role="img"
                    aria-label={t(
                        'Questions in turn, over this month’s messages and images and a reply streaming in',
                    )}
                >
                    {/* the questions as a stack: the front one goes to the back every 4 s */}
                    <div
                        className="relative mt-6 h-[76px] w-full max-w-[400px]"
                        data-testid="ask-deck"
                    >
                        {asks.map((ask, i) => (
                            <div
                                key={ask.title}
                                className="border-border bg-background motion-safe:animate-chat-deck absolute inset-0 flex origin-top items-center gap-3.5 rounded-xl border px-[18px] shadow-[0_10px_28px_-16px_rgb(0_0_0/0.3)] [--delay:calc(var(--i)*4s-16s)]"
                                style={{ '--i': i, ...still[i] } as CSSProperties}
                                aria-hidden={i ? 'true' : undefined}
                            >
                                <StepGlyph state={ask.state} className="size-8" />
                                <span className="flex min-w-0 flex-col gap-1">
                                    <b className="truncate font-medium">
                                        {t(ask.title)}
                                    </b>
                                    <small className="text-muted-foreground text-[13px]">
                                        {t(ask.text)}
                                    </small>
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="grid min-h-0 w-full flex-1 grid-cols-[minmax(0,1fr)] grid-rows-1 justify-center gap-3 sm:-mx-10 sm:w-[calc(100%+80px)] sm:grid-cols-[minmax(0,1fr)_minmax(0,360px)_minmax(0,1fr)]">
                        {/* the cards beside it are whole cards, cut by the cell's edges like slides */}
                        {meters.map((meter, m) => (
                            <div
                                key={meter.label}
                                className={cn(card, side, meter.place)}
                                style={{ order: m ? 3 : 1 }}
                            >
                                <span className="flex items-baseline justify-between">
                                    <small className="text-muted-foreground text-[13px]">
                                        {t(meter.label)}
                                    </small>
                                    <b className="text-[15px] font-semibold tabular-nums">
                                        {meter.used} / {meter.of}
                                    </b>
                                </span>
                                <span className="bg-muted mt-2 h-2 overflow-hidden rounded-full">
                                    <i
                                        className="bg-primary block h-full rounded-full"
                                        style={{
                                            width: `${(meter.used / meter.of) * 100}%`,
                                        }}
                                    />
                                </span>
                                <small className="text-muted-foreground text-[13px]">
                                    {t('Free plan · resets on the 1st')}
                                </small>
                            </div>
                        ))}
                        <div className={card} style={{ order: 2 }}>
                            <span className="flex items-baseline justify-between">
                                <small className="text-muted-foreground text-[13px]">
                                    {t('Reply · streaming')}
                                </small>
                                <b className="text-done flex items-center gap-1.5 text-[13px] font-medium">
                                    <StepGlyph state="done" className="size-3.5" />
                                    {t('Looked up your account')}
                                </b>
                            </span>
                            <span
                                className={cn(
                                    ruled,
                                    'flex-1 [mask-image:linear-gradient(to_right,transparent,#000_25%)]',
                                )}
                            >
                                <svg
                                    className="fill-primary motion-safe:animate-chat-slide h-full w-[200%] max-w-none [--duration:10s]"
                                    viewBox={`0 0 ${LOOP * 2} 100`}
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    {words.map((word, i) => (
                                        <rect
                                            key={i}
                                            x={word.x}
                                            y={word.y}
                                            width={word.w}
                                            height="8"
                                            rx="2"
                                            className={i % 3 ? 'opacity-60' : ''}
                                        />
                                    ))}
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
            </FeatureCell>

            <FeatureCell
                title="Let your browser’s agent drive."
                text="Through WebMCP, an agent in your own browser can ask the assistant, read the open chat and switch between chats."
                className="sm:max-lg:col-span-6"
                wide
                lead
                data-testid="action-cell"
            >
                <div className="h-full overflow-hidden [mask-image:linear-gradient(transparent,#000_15%_70%,transparent),linear-gradient(to_left,transparent,#000_15%)] [mask-composite:intersect] sm:-mr-10">
                    {/* the log twice over, drifting up as new rows arrive at its foot */}
                    <ol
                        className="motion-safe:animate-chat-feed grid gap-2 [--duration:36s] [--feed-gap:8px]"
                        data-testid="agent-log"
                        aria-label={t('A browser agent’s WebMCP calls')}
                    >
                        {[...agentLog, ...agentLog].map((row, i) => (
                            <li
                                key={i}
                                className="border-border bg-background flex h-9 items-center gap-3 rounded-lg border px-3.5 font-mono text-[13px] whitespace-nowrap"
                                aria-hidden={
                                    i >= agentLog.length ? 'true' : undefined
                                }
                            >
                                <time className="text-muted-foreground">
                                    {row.at}
                                </time>
                                <b
                                    className={cn(
                                        'rounded px-1.5 py-0.5 font-medium',
                                        tag[row.kind],
                                    )}
                                >
                                    {row.tag}
                                </b>
                                <span>{row.text}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </FeatureCell>
        </div>
    );
}
