/*
 * The site's bar, for every page in SiteLayout. Flat across the top of the page; out of the
 * way while the reader scrolls down; back as a floating island when they scroll up. The
 * island is only a ground drawn behind the bar's own content, so the logo, links and buttons
 * never move: the switch is a fade. It stays while its menus are open or hold the focus.
 */
import AppLogo from '@/components/AppLogo';
import { featureMenu, sections } from '@/components/landing/content';
import ThemeSelector from '@/components/ThemeSelector';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { useStartChatting } from '@/hooks/useStartChatting';
import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';
import { useAuth } from '@saucebase/react/hooks/useAuth';
import { useT } from '@saucebase/react/i18n';
import {
    ChevronDown,
    ChevronRight,
    History,
    Image as ImageIcon,
    Menu,
    MessageSquareText,
    SlidersHorizontal,
    Wrench,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const icons = {
    stream: MessageSquareText,
    tools: Wrench,
    image: ImageIcon,
    models: SlidersHorizontal,
    history: History,
};

const link =
    'text-foreground/80 hover:text-foreground rounded-lg px-3 py-2 text-[15px] font-medium transition-colors';

// SiteLayout imports the bar as core's default export; this file replaces core's.
export default function Header() {
    const t = useT();
    const page = usePage();
    const { login } = useAuth();
    const { href: startHref, start } = useStartChatting();
    const user = (page.props.auth as { user?: unknown } | undefined)?.user;
    const guest = route().has('login') && !user;
    const member = !!user && route().has('ai-chat.index');

    const bar = useRef<HTMLElement>(null);
    const [state, setState] = useState<'flat' | 'hidden' | 'island'>('flat');
    const [featuresOpen, setFeaturesOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const lastY = useRef(0);

    useEffect(() => {
        function follow() {
            const y = window.scrollY;

            if (Math.abs(y - lastY.current) < 6) {
                return;
            }

            const busy =
                featuresOpen ||
                menuOpen ||
                !!bar.current?.matches(':focus-within');
            const down = y > lastY.current && !busy;

            lastY.current = y;
            if (y < 80) {
                setState('flat');
            } else {
                setState(down ? 'hidden' : 'island');
            }
        }

        window.addEventListener('scroll', follow, { passive: true });
        return () => window.removeEventListener('scroll', follow);
    }, [featuresOpen, menuOpen]);

    return (
        <header
            ref={bar}
            className={cn(
                'fixed inset-x-0 top-0 z-50 h-16 transition-[opacity,visibility] duration-200 lg:h-20',
                {
                    'bg-background border-border motion-safe:animate-chat-show border-b':
                        state === 'flat',
                    'motion-safe:animate-chat-show-again': state === 'island',
                    'pointer-events-none invisible opacity-0':
                        state === 'hidden',
                },
            )}
            data-nav={state === 'flat' ? undefined : state}
            data-testid="site-header"
        >
            <div
                className={cn(
                    'chat-wrap relative isolate flex h-full items-center justify-between gap-6',
                    {
                        'before:border-border before:bg-background/70 before:absolute before:-inset-x-4 before:inset-y-1 before:-z-10 before:rounded-2xl before:border before:shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_-8px_rgb(0_0_0/0.18)] before:backdrop-blur-lg before:backdrop-saturate-150 sm:before:-inset-x-5 lg:before:inset-y-2':
                            state === 'island',
                    },
                )}
            >
                <Link href="/" className="flex shrink-0 items-center">
                    {/* the lockup, and on a phone just the mark */}
                    <span className="flex max-sm:hidden">
                        <AppLogo size="md" />
                    </span>
                    <span className="flex sm:hidden">
                        <AppLogo size="md" variant="icon" />
                    </span>
                </Link>

                <nav
                    className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
                    aria-label={t('Main')}
                >
                    <Popover open={featuresOpen} onOpenChange={setFeaturesOpen}>
                        {/* a button, not a link: it opens the menu and goes nowhere */}
                        <PopoverTrigger
                            className={cn(link, 'inline-flex items-center gap-1')}
                            data-testid="header-features"
                        >
                            {t('Features')}
                            <ChevronDown
                                className={cn('size-3.5 transition-transform', {
                                    'rotate-180': featuresOpen,
                                })}
                            />
                        </PopoverTrigger>
                        <PopoverContent
                            align="start"
                            sideOffset={12}
                            className="grid w-[540px] grid-cols-2 gap-1 rounded-xl p-2"
                        >
                            {featureMenu.map((item) => {
                                const Icon = icons[item.icon];

                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className="hover:bg-muted flex gap-3 rounded-lg p-3 transition-colors"
                                        onClick={() => setFeaturesOpen(false)}
                                    >
                                        <span className="bg-muted text-foreground border-border grid size-10 shrink-0 place-items-center rounded-lg border">
                                            <Icon className="size-5" />
                                        </span>
                                        <span className="flex flex-col gap-0.5">
                                            <span className="text-sm font-medium">
                                                {t(item.label)}
                                            </span>
                                            <span className="text-muted-foreground text-sm">
                                                {t(item.text)}
                                            </span>
                                        </span>
                                    </a>
                                );
                            })}
                        </PopoverContent>
                    </Popover>
                    {sections.map((item) => (
                        <a key={item.href} className={link} href={item.href}>
                            {t(item.label)}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    {/* a phone has no room beside the call to action: its menu holds the switch */}
                    <span
                        className="flex max-sm:hidden"
                        data-testid="header-theme"
                    >
                        <ThemeSelector />
                    </span>
                    {guest ? (
                        <a
                            className={cn(link, 'max-lg:hidden')}
                            href={route('login')}
                            data-testid="header-sign-in"
                            onClick={login}
                        >
                            {t('Sign in')}
                        </a>
                    ) : (
                        member && (
                            <Link
                                className={cn(link, 'max-lg:hidden')}
                                href={route('ai-chat.index')}
                            >
                                {t('Open chat')}
                            </Link>
                        )
                    )}
                    <a
                        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors max-[359px]:hidden"
                        href={startHref}
                        data-testid="header-get-started"
                        onClick={start}
                    >
                        {t('Start chatting free')}
                        <ChevronRight className="size-4" />
                    </a>
                    <button
                        type="button"
                        className="text-foreground/80 hover:bg-muted rounded-lg p-2 lg:hidden"
                        aria-expanded={menuOpen}
                        aria-label={t('Menu')}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>

                {/* a phone's and a tablet's menu: the same entries, stacked */}
                {menuOpen && (
                    <div className="bg-popover border-border absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-xl border p-2 shadow-lg lg:hidden">
                        {[...featureMenu, ...sections].map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="hover:bg-muted rounded-lg px-3 py-2.5 text-[15px] font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                {t(item.label)}
                            </a>
                        ))}
                        {guest ? (
                            <a
                                className="border-border hover:bg-muted mt-1 rounded-lg border-t px-3 py-2.5 text-[15px] font-medium"
                                href={route('login')}
                                onClick={(event) => {
                                    setMenuOpen(false);
                                    login(event);
                                }}
                            >
                                {t('Sign in')}
                            </a>
                        ) : (
                            member && (
                                <Link
                                    className="border-border hover:bg-muted mt-1 rounded-lg border-t px-3 py-2.5 text-[15px] font-medium"
                                    href={route('ai-chat.index')}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {t('Open chat')}
                                </Link>
                            )
                        )}
                        <div className="border-border mt-1 border-t px-1 pt-2 sm:hidden">
                            <ThemeSelector inline fullWidth />
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
