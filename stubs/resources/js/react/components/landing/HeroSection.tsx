// The hero: the words and the one main button beside the product itself, over the live stream.
import { buttonVariants } from '@/components/ui/button';
import { useStartChatting } from '@/hooks/useStartChatting';
import { cn } from '@/lib/utils';
import { useSettings } from '@saucebase/react/hooks/useSettings';
import { useT } from '@saucebase/react/i18n';
import { ChevronRight } from 'lucide-react';
import { AppWindow } from './AppWindow';
import { HeroStream } from './HeroStream';

export function HeroSection() {
    const t = useT();
    const settings = useSettings();
    const name = settings.general.site_name;
    const { href, start } = useStartChatting();

    return (
        <section
            className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20 lg:pt-32"
            aria-labelledby="hero-h"
            data-testid="chat-hero"
        >
            <HeroStream />
            <div className="chat-wrap relative z-10 grid items-center gap-x-6 gap-y-14 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <h1
                        id="hero-h"
                        className="motion-safe:animate-chat-rise text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance sm:text-5xl xl:text-6xl"
                    >
                        {t('An assistant that knows your account')}
                    </h1>
                    <p className="motion-safe:animate-chat-rise text-foreground/85 mt-6 text-lg leading-relaxed [--delay:0.1s] md:text-xl">
                        {t(
                            ':name answers as it writes, searches the web when a question needs it, draws images right in the chat and reads your own plan and limits when you ask.',
                            { name },
                        )}
                    </p>
                    <a
                        className={cn(
                            buttonVariants({ size: 'lg' }),
                            'motion-safe:animate-chat-rise mt-8 h-11 px-5 text-[15px] [--delay:0.2s]',
                        )}
                        href={href}
                        data-testid="chat-home-start"
                        onClick={start}
                    >
                        {t('Start chatting free')}
                        <ChevronRight />
                    </a>
                </div>
                <AppWindow className="motion-safe:animate-chat-rise [--delay:0.3s] lg:col-span-7" />
            </div>
        </section>
    );
}
