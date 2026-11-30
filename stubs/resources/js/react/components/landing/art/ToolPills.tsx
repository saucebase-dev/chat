// The assistant's tools as stacked pills: the provider's web search, image generation and the
// one that reads the user's own account.
import { cn } from '@/lib/utils';
import { useT } from '@saucebase/react/i18n';

const pills = [
    { label: 'Web search', dot: 'bg-tool' },
    { label: 'Generate image', dot: 'bg-tool' },
    { label: 'About my account', dot: 'bg-done' },
    { label: 'Your next tool', dot: 'bg-muted-foreground/40' },
];
const ring = 'size-2 rounded-full border-[1.5px] border-current opacity-50';

export function ToolPills() {
    const t = useT();

    return (
        <div
            className="grid content-start gap-2 [mask-image:linear-gradient(#000_70%,transparent)] px-2"
            role="img"
            aria-label={t(
                'Three tools: web search, image generation and the user’s own account, with room for one more',
            )}
        >
            {pills.map((pill, i) => (
                <span
                    key={pill.label}
                    className={cn(
                        'border-border bg-background text-muted-foreground flex h-12 items-center gap-3 rounded-xl border px-4 font-mono text-xs font-medium tracking-[0.08em] uppercase',
                        {
                            'border-dashed bg-transparent':
                                i === pills.length - 1,
                        },
                    )}
                >
                    <i className={cn('size-2 rounded-full', pill.dot)} />
                    <span className="flex-1 text-center">{t(pill.label)}</span>
                    <i className={ring} />
                </span>
            ))}
        </div>
    );
}
