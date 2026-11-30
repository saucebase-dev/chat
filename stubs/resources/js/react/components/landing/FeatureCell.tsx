/*
 * One cell of a ruled grid (FeatureGrid, ChatInAction): its words, then its drawing running to
 * the cell's foot. The grid draws the outer top and left rules; each cell its right and bottom.
 * `lead` sets the words as one line, the claim in the ink and the rest muted.
 */
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';
import type { ComponentProps } from 'react';

export function FeatureCell({
    title,
    text,
    wide = false,
    lead = false,
    children,
    className,
    ...rest
}: ComponentProps<'article'> & {
    title: string;
    text: string;
    wide?: boolean;
    lead?: boolean;
}) {
    const t = useT();

    return (
        <article
            className={cn(
                'border-border col-span-6 flex min-w-0 flex-col gap-6 overflow-hidden border-r border-b px-6 pt-7 sm:col-span-3 sm:px-10 sm:pt-10',
                wide ? 'lg:col-span-3' : 'lg:col-span-2',
                className,
            )}
            data-testid="feature-cell"
            // An id (a menu's anchor) or another test id reaches the cell, as in Vue.
            {...rest}
        >
            {lead ? (
                <p className="text-muted-foreground max-w-xl text-xl leading-snug">
                    <b className="text-foreground font-medium">{t(title)}</b>{' '}
                    {t(text)}
                </p>
            ) : (
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-medium">{t(title)}</h3>
                    <p className="text-muted-foreground">{t(text)}</p>
                </div>
            )}
            <div
                className={cn(
                    'relative isolate mt-auto h-[200px] sm:h-[260px]',
                    wide && 'lg:h-[320px]',
                )}
                data-testid="feature-art"
            >
                {/* the floor every drawing stands on: a soft shade squashed to the isometric 2:1, lighter on the light ground */}
                <i
                    className="absolute top-[70%] left-1/2 -z-10 aspect-[2/1] w-[160%] -translate-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--foreground)_6%,transparent),transparent)] dark:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent)]"
                    aria-hidden="true"
                />
                {children}
            </div>
        </article>
    );
}
