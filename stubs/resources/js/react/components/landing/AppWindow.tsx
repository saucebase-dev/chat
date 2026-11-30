/*
 * The chat in one window: the chat history (drifting up, as a live list does) beside the open
 * chat. It fills in after it lands: the list, the question, the step the assistant took, then the
 * answer word by word, and the box for the next question. --i on each item sets its turn.
 */
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';
import { ArrowUp, ChevronDown, Plus } from 'lucide-react';
import { Fragment, type CSSProperties } from 'react';
import { chats, transcript } from './content';
import { StepGlyph } from './StepGlyph';

const rise = 'motion-safe:animate-chat-rise';

const listFade =
    'lg:after:to-card lg:after:pointer-events-none lg:after:absolute lg:after:inset-x-0 lg:after:bottom-0 lg:after:h-16 lg:after:bg-linear-to-b lg:after:from-transparent';

const meters = [
    { label: 'Messages', used: 12, of: 50 },
    { label: 'Images', used: 2, of: 5 },
];

export function AppWindow({ className }: { className?: string }) {
    const t = useT();
    // the answer's words, each rising in on its turn
    const words = t(transcript.answer).split(' ');

    return (
        <div
            className={cn(
                'bg-card text-foreground border-border grid grid-cols-1 overflow-clip rounded-md border text-[13px] leading-snug shadow-[0_24px_48px_-20px_rgb(0_0_0/0.25)] max-lg:grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]',
                className,
            )}
            role="img"
            aria-label={t(
                'The chat: a list of past chats, with one open where the assistant looked up the account to answer a question about the plan',
            )}
        >
            <div
                className={cn(
                    'relative min-h-0 min-w-0 overflow-hidden max-lg:max-h-[252px] max-sm:hidden',
                    listFade,
                )}
            >
                <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] content-start gap-4 px-6 py-5">
                    <div className="border-border flex items-center gap-2 rounded-md border px-3 py-2 font-medium">
                        <Plus className="size-4" />
                        {t('New chat')}
                    </div>
                    {/* the list twice over, drifting up; the copy is hidden from readers */}
                    <div className="-mx-3 overflow-hidden [mask-image:linear-gradient(transparent,#000_6%_85%,transparent)] px-3 [contain:size]">
                        <ul className="motion-safe:animate-chat-feed grid [--delay:1.2s]">
                            {[...chats, ...chats].map((chat, i) => (
                                <li
                                    key={i}
                                    className={cn(
                                        'border-border data-open:bg-muted -mx-3 flex items-baseline gap-2.5 border-t px-3 py-2.5 [--delay:calc(0.45s+var(--i)*40ms)] data-open:rounded-md data-open:border-transparent [[data-open]+&]:border-transparent',
                                        rise,
                                    )}
                                    data-open={i === 0 ? '' : undefined}
                                    aria-current={i === 0 ? 'true' : undefined}
                                    aria-hidden={
                                        i >= chats.length ? 'true' : undefined
                                    }
                                    style={{ '--i': i } as CSSProperties}
                                    data-testid="hero-chat"
                                >
                                    <b className="min-w-0 flex-1 truncate font-medium">
                                        {t(chat.title)}
                                    </b>
                                    <small className="text-muted-foreground shrink-0 text-[13px] tabular-nums">
                                        {t(chat.when)}
                                    </small>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-border relative flex min-w-0 flex-col sm:max-lg:border-t lg:border-l">
                <div className="border-border flex items-center justify-between gap-3 border-b px-6 py-3.5 whitespace-nowrap">
                    <b className="truncate text-base font-medium">
                        {t(chats[0].title)}
                    </b>
                    {/* the model picker: the models the admin offers */}
                    <span className="border-border text-muted-foreground flex items-center gap-1.5 rounded-md border px-2.5 py-1">
                        {t('Balanced')}
                        <ChevronDown className="size-3.5" />
                    </span>
                </div>

                <div className="grid flex-1 content-start gap-4 px-6 py-5">
                    <p
                        className={cn(
                            'bg-muted ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-4 py-2.5 [--delay:0.55s]',
                            rise,
                        )}
                        data-testid="hero-question"
                    >
                        {t(transcript.question)}
                    </p>
                    <p
                        className={cn(
                            'text-muted-foreground flex items-center gap-2 [--delay:0.9s]',
                            rise,
                        )}
                        data-testid="hero-step"
                    >
                        <StepGlyph state="done" />
                        {t(transcript.step)}
                    </p>
                    <p className="max-w-[95%] text-[14px] leading-relaxed">
                        {words.map((word, i) => (
                            <Fragment key={i}>
                                <span
                                    className="motion-safe:animate-chat-rise inline-block [--delay:calc(1.2s+var(--i)*45ms)]"
                                    style={{ '--i': i } as CSSProperties}
                                >
                                    {word}
                                </span>{' '}
                            </Fragment>
                        ))}
                    </p>
                    {/* what the answer read: this month's use against the plan */}
                    <div
                        className={cn(
                            'grid grid-cols-2 gap-3 [--delay:2.6s]',
                            rise,
                        )}
                    >
                        {meters.map((meter) => (
                            <span
                                key={meter.label}
                                className="border-border grid gap-2 rounded-md border px-3 py-2.5"
                            >
                                <span className="flex justify-between gap-2">
                                    <span className="text-muted-foreground">
                                        {t(meter.label)}
                                    </span>
                                    <b className="font-medium whitespace-nowrap tabular-nums">
                                        {meter.used} / {meter.of}
                                    </b>
                                </span>
                                <span className="bg-muted h-1.5 overflow-hidden rounded-full">
                                    <i
                                        className="bg-primary motion-safe:animate-chat-grow block h-full origin-left rounded-full [--delay:2.8s]"
                                        style={{
                                            width: `${(meter.used / meter.of) * 100}%`,
                                        }}
                                    />
                                </span>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="px-6 pb-5">
                    <div className="border-border bg-background flex items-center gap-3 rounded-xl border py-2 pr-2 pl-4">
                        <span className="text-muted-foreground flex-1">
                            {t('Ask anything')}
                        </span>
                        <span className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-lg">
                            <ArrowUp className="size-4" />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
