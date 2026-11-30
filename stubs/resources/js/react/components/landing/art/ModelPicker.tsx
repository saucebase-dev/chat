/*
 * The models in two windows cut by the cell's foot: the picker open above the chat, holding the
 * models the admin offers, beside the admin's settings where they are chosen, with the
 * instructions added to the assistant's own.
 */
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';
import { Check, ChevronDown } from 'lucide-react';

const models = [
    { label: 'Quick', provider: 'OpenAI' },
    { label: 'Balanced', provider: 'Anthropic' },
    { label: 'Long reads', provider: 'Gemini' },
];
const label =
    'text-muted-foreground font-mono text-[11px] font-medium tracking-[0.08em] uppercase';
const card =
    'border-border bg-background flex flex-col gap-3 rounded-t-xl border border-b-0 px-4 pt-4 text-[13px]';

export function ModelPicker() {
    const t = useT();

    return (
        <div
            className="grid h-full grid-cols-1 gap-4 [mask-image:linear-gradient(#000_80%,transparent)] sm:grid-cols-2"
            role="img"
            aria-label={t(
                'The model picker open with three models, beside the admin settings that choose them and add instructions',
            )}
        >
            <div className={card}>
                <span className="border-border flex items-center justify-between rounded-md border px-3 py-2 font-medium">
                    {t('Balanced')}
                    <ChevronDown className="text-muted-foreground size-4" />
                </span>
                <ul className="border-border bg-popover grid gap-0.5 rounded-lg border p-1 shadow-[0_10px_28px_-16px_rgb(0_0_0/0.3)]">
                    {models.map((model) => (
                        <li
                            key={model.label}
                            className={cn(
                                'flex items-center gap-2 rounded-md px-2.5 py-2',
                                { 'bg-muted': model.label === 'Balanced' },
                            )}
                        >
                            <span className="flex-1 font-medium">
                                {t(model.label)}
                            </span>
                            <span className="text-muted-foreground text-xs">
                                {model.provider}
                            </span>
                            <Check
                                className={cn(
                                    'size-4',
                                    model.label === 'Balanced' ? '' : 'invisible',
                                )}
                            />
                        </li>
                    ))}
                </ul>
            </div>

            <div className={cn(card, 'max-sm:hidden')}>
                <b className="font-semibold">{t('AI chat settings')}</b>
                <div className="grid gap-1.5">
                    <span className={label}>{t('Models users can pick')}</span>
                    {models.map((model) => (
                        <p
                            key={model.label}
                            className="flex justify-between gap-3"
                        >
                            <span>{t(model.label)}</span>
                            <span className="text-muted-foreground font-mono text-xs">
                                {model.provider.toLowerCase()}
                            </span>
                        </p>
                    ))}
                </div>
                <div className="grid gap-1.5">
                    <span className={label}>{t('Extra instructions')}</span>
                    <p className="border-border text-muted-foreground rounded-md border px-3 py-2">
                        {t(
                            'Answer in plain English. Point billing questions to the account page.',
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
