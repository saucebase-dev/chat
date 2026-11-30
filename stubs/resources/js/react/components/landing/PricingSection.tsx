// Pricing: what every plan includes beside the two plans, then the buyer's last questions,
// by topic.
import { buttonVariants } from '@/components/ui/button';
import { useStartChatting } from '@/hooks/useStartChatting';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { useSettings } from '@saucebase/react/hooks/useSettings';
import { useT } from '@saucebase/react/i18n';
import { ArrowRight, Check, CircleCheck } from 'lucide-react';
import { included, plans, questions } from './content';

export function PricingSection() {
    const t = useT();
    const { href, start } = useStartChatting();
    const settings = useSettings();
    const name = settings.general.site_name;

    return (
        <section
            id="pricing"
            className="py-24 md:py-32"
            aria-labelledby="pricing-h"
        >
            <div className="chat-wrap grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-5 lg:col-span-4">
                    <h2
                        id="pricing-h"
                        className="text-4xl font-medium tracking-[-0.03em] md:text-5xl"
                    >
                        {t('Pricing')}
                    </h2>
                    <p className="text-muted-foreground">
                        {t(
                            'Free for 50 messages and 5 images a month, with no card. Pro raises that to 2,000 messages and 100 images.',
                        )}
                    </p>
                    <p className="font-medium">{t('Every plan includes')}</p>
                    <ul className="flex flex-col gap-3">
                        {included.map((line) => (
                            <li key={line} className="flex items-center gap-3">
                                <CircleCheck className="fill-primary text-primary-foreground size-5" />
                                {t(line)}
                            </li>
                        ))}
                    </ul>
                </div>

                {plans.map((plan) => (
                    <article
                        key={plan.name}
                        className={cn(
                            'bg-card flex flex-col gap-4 rounded-2xl px-8 py-6 lg:col-span-4',
                            plan.featured
                                ? 'border-primary border-[3px] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.3)]'
                                : 'border-border border-2',
                        )}
                        data-testid="plan-card"
                    >
                        <h3 className="font-medium">{t(plan.name)}</h3>
                        <p className="flex items-baseline gap-2">
                            <span className="text-5xl font-medium tracking-[-0.04em]">
                                {plan.price}
                            </span>
                            <small className="text-muted-foreground text-sm">
                                {t(plan.per)}
                            </small>
                        </p>
                        <p className="text-foreground/80">{t(plan.for)}</p>
                        {plan.featured ? (
                            <Link
                                className={cn(
                                    buttonVariants({ size: 'lg' }),
                                    'h-11 text-[15px]',
                                )}
                                href={route('billing.plans')}
                            >
                                {t('Get the Pro plan')} <ArrowRight />
                            </Link>
                        ) : (
                            <a
                                className={cn(
                                    buttonVariants({
                                        variant: 'link',
                                        size: 'lg',
                                    }),
                                    'text-foreground h-11 text-[15px] underline underline-offset-4',
                                )}
                                href={href}
                                onClick={start}
                            >
                                {t('Try the free plan')} <ArrowRight />
                            </a>
                        )}
                        <ul className="border-border flex flex-col gap-2 border-t pt-4">
                            {plan.lines.map((line) => (
                                <li
                                    key={line}
                                    className="flex items-center gap-3"
                                >
                                    <Check className="text-muted-foreground size-4" />
                                    {t(line)}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <div
                id="questions"
                className="chat-wrap mt-24 grid scroll-mt-24 gap-10 md:mt-32 lg:grid-cols-12"
            >
                <div className="flex flex-col gap-4 lg:col-span-4">
                    <h2
                        id="questions-h"
                        className="text-4xl font-medium tracking-[-0.03em] md:text-5xl"
                    >
                        {t('Questions')}
                    </h2>
                    <p className="text-muted-foreground">
                        {t('What people ask before their first chat.')}
                    </p>
                </div>

                <div className="flex flex-col gap-12 lg:col-span-8">
                    {questions.map((group) => (
                        <section key={group.topic} aria-label={t(group.topic)}>
                            <h3 className="text-muted-foreground mb-3 font-mono text-xs font-medium tracking-[0.08em] uppercase">
                                {t(group.topic)}
                            </h3>
                            <dl>
                                {group.items.map((item) => (
                                    <div
                                        key={item.q}
                                        className="border-border grid gap-2 border-t py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
                                    >
                                        <dt className="font-medium">
                                            {t(item.q, { name })}
                                        </dt>
                                        <dd className="text-muted-foreground">
                                            {t(item.a, { name })}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    ))}
                </div>
            </div>
        </section>
    );
}
