/*
 * The chat's landing page, in the site's layout (the bar and the footer, as on every public
 * page). Each section is its own component in components/landing; their words and sample data
 * are in components/landing/content.ts; their motion is in resources/css/chat.css.
 */
import { GlobalComponents } from '@/components/GlobalComponents';
import { ChatInAction } from '@/components/landing/ChatInAction';
import { ClosingCta } from '@/components/landing/ClosingCta';
import { FeatureGrid } from '@/components/landing/FeatureGrid';
import { HeroSection } from '@/components/landing/HeroSection';
import { PricingSection } from '@/components/landing/PricingSection';
import SiteLayout from '@/layouts/SiteLayout';
import { useSettings } from '@saucebase/react/hooks/useSettings';
import { useT } from '@saucebase/react/i18n';

const heading =
    'text-4xl font-medium tracking-[-0.03em] text-balance [font-stretch:104%] md:text-5xl';

export default function Index() {
    const t = useT();
    const settings = useSettings();
    const name = settings.general.site_name;

    return (
        <SiteLayout
            title={t(':name: the assistant that knows your account', { name })}
            description={
                settings.general.site_description ??
                t(
                    'An AI chat that streams its answers, searches the web, draws images and reads your own plan and limits.',
                )
            }
            image="/share.jpg"
        >
            <main id="top" data-testid="chat-home">
                <GlobalComponents position="home::content.before" />

                <HeroSection />

                <section
                    id="features"
                    className="scroll-mt-16 py-24 md:py-32"
                    aria-labelledby="features-h"
                >
                    <div className="chat-wrap">
                        <div className="mx-auto mb-16 flex max-w-3xl flex-col items-center gap-4 text-center">
                            <span className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-sm font-medium">
                                {t('Features')}
                            </span>
                            <h2 id="features-h" className={heading}>
                                {t('Everything a good conversation needs')}
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                {t(
                                    ':name answers as it writes, reaches for the right tool and keeps every chat, with the models your admin picks.',
                                    { name },
                                )}
                            </p>
                        </div>
                        <FeatureGrid />
                    </div>
                </section>

                <section
                    id="in-action"
                    className="scroll-mt-16 pb-24 md:pb-32"
                    aria-labelledby="in-action-h"
                >
                    <div className="chat-wrap">
                        <div className="mb-16 flex max-w-3xl flex-col gap-4">
                            <h2 id="in-action-h" className={heading}>
                                {t('Answers about you, not a guess')}
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                {t(
                                    'The assistant looks up what it needs before it answers, and an agent in your browser can use the chat the way you do.',
                                )}
                            </p>
                        </div>
                        <ChatInAction />
                    </div>
                </section>

                <PricingSection />

                <GlobalComponents position="home::content.after" />

                <ClosingCta />
            </main>
        </SiteLayout>
    );
}
