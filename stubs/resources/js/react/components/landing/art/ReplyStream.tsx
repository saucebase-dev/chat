/*
 * A reply as it streams: the question, then the answer written word by word, held, and cleared
 * for the next turn (chat-type, 8 s), with the caret where the next word lands.
 */
import { useT } from '@saucebase/react/i18n';
import { Fragment, type CSSProperties } from 'react';

export function ReplyStream() {
    const t = useT();
    const words = t(
        'Start with the cast-iron pan on high heat, then add the onions and leave them alone for four minutes.',
    ).split(' ');

    return (
        <div
            className="border-border bg-background mx-auto flex h-full max-w-[400px] flex-col gap-3.5 rounded-t-xl border border-b-0 px-4 pt-4 text-[13px] [mask-image:linear-gradient(#000_80%,transparent)]"
            role="img"
            aria-label={t('A reply appearing word by word as it is written')}
        >
            <p className="bg-muted ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2">
                {t('How do I brown onions without burning them?')}
            </p>
            <p className="leading-relaxed">
                {words.map((word, i) => (
                    <Fragment key={i}>
                        <span
                            className="motion-safe:animate-chat-type inline-block [--delay:calc(var(--i)*120ms)]"
                            style={{ '--i': i } as CSSProperties}
                        >
                            {word}
                        </span>{' '}
                    </Fragment>
                ))}
                <i className="bg-primary motion-safe:animate-pulse inline-block h-3.5 w-1.5 translate-y-0.5 rounded-sm" />
            </p>
        </div>
    );
}
