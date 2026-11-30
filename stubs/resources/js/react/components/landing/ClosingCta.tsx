// The last call to action, on the dark band above the footer.
import { buttonVariants } from '@/components/ui/button';
import { useStartChatting } from '@/hooks/useStartChatting';
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';
import { ChevronRight } from 'lucide-react';

export function ClosingCta() {
    const t = useT();
    const { href, start } = useStartChatting();

    return (
        <section
            className="dark bg-secondary text-foreground py-16 md:py-24"
            aria-labelledby="close-h"
        >
            <div className="chat-wrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
                <div className="flex flex-col gap-3">
                    <h2
                        id="close-h"
                        className="text-4xl font-medium tracking-[-0.03em] md:text-5xl"
                    >
                        {t('Ask your first question today')}
                    </h2>
                    <p className="text-foreground/85 text-lg">
                        {t(
                            'Free for 50 messages and 5 images a month. No card needed.',
                        )}
                    </p>
                </div>
                <a
                    className={cn(
                        buttonVariants({ variant: 'secondary', size: 'lg' }),
                        'bg-foreground text-background hover:bg-foreground/90 h-11 self-start px-5 text-[15px] md:self-auto',
                    )}
                    href={href}
                    onClick={start}
                >
                    {t('Start chatting free')}
                    <ChevronRight />
                </a>
            </div>
        </section>
    );
}
